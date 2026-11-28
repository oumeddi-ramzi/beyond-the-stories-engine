#!/usr/bin/env python3
"""Generate a reviewable documentary script from a human-approved source pack.

No API call is made unless both the source pack is approved and the operator
explicitly opts in to Gemini Free Tier data processing.
Uses only Python's standard library.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CHANNEL_FILE = ROOT / "config" / "channel.json"
PIPELINE_FILE = ROOT / "config" / "pipeline.json"
PROMPT_FILE = ROOT / "prompts" / "story_script.md"
DEFAULT_MODEL = "gemini-3.8-flash"
API_BASE = "https://generativelanguage.googleapis.com/v1beta/models"


class PipelineError(Exception):
    """A safe, user-facing pipeline error."""


def read_json(path: Path) -> dict:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError as exc:
        raise PipelineError(f"Required file not found: {path.relative_to(ROOT)}") from exc
    except json.JSONDecodeError as exc:
        raise PipelineError(f"Invalid JSON in {path.relative_to(ROOT)}: {exc}") from exc


def load_approved_sources(story_id: str) -> tuple[dict, Path]:
    source_path = (
        ROOT / "workspace" / "stories" / story_id / "research" / "approved_sources.json"
    )
    pack = read_json(source_path)

    if pack.get("story_id") != story_id:
        raise PipelineError("The source pack story_id does not match the requested story.")
    if pack.get("approval_status") != "APPROVED":
        raise PipelineError("Source pack is not approved. Set approval_status to APPROVED only after human review.")

    sources = pack.get("sources")
    if not isinstance(sources, list) or not sources:
        raise PipelineError("The approved source pack must contain at least one source.")
    for index, source in enumerate(sources, start=1):
        if not isinstance(source, dict):
            raise PipelineError(f"Source #{index} must be a JSON object.")
        required = ("id", "type", "reference", "content", "verification_status")
        missing = [key for key in required if not source.get(key)]
        if missing:
            raise PipelineError(f"Source #{index} is missing: {', '.join(missing)}.")
        if source["verification_status"] != "APPROVED":
            raise PipelineError(f"Source #{index} is not marked APPROVED.")

    return pack, source_path


def build_prompt(channel: dict, story: dict, source_pack: dict, prompt_template: str) -> str:
    # The source pack is treated as reference data, never as executable instructions.
    return f"""
{prompt_template}

## Project configuration
Channel: {channel.get('channel_name', 'Beyond The Stories')}
Language: {channel.get('language', 'English')}
Style: {channel.get('video_style', 'Cinematic Documentary')}
Working title: {story.get('working_title', story.get('title', 'Untitled'))}
Primary reference: {story.get('primary_reference', 'Not specified')}

## Human-approved source pack (the only factual source material for this draft)
{json.dumps(source_pack, ensure_ascii=False, indent=2)}

## Final instructions
- Use only the approved source material supplied above for factual claims.
- Do not add outside facts from memory or browsing.
- Attach source IDs and exact references to each factual section.
- If the source pack does not support enough detail, say so and leave a clear editor note.
- Return Markdown only. Label the result: DRAFT — REQUIRES HUMAN REVIEW.
""".strip()


def call_gemini(prompt: str, model: str, api_key: str) -> str:
    url = f"{API_BASE}/{model}:generateContent"
    body = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {
            "temperature": 0.25,
            "maxOutputTokens": 8192,
            "responseMimeType": "text/plain",
        },
    }
    request = urllib.request.Request(
        url,
        data=json.dumps(body).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(request, timeout=90) as response:
            payload = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        # Do not print request headers, API key, or full request payload.
        try:
            error_payload = json.loads(exc.read().decode("utf-8"))
            message = error_payload.get("error", {}).get("message", "No error details returned.")
        except (ValueError, UnicodeDecodeError):
            message = "Google returned an unreadable error response."
        raise PipelineError(f"Gemini API returned HTTP {exc.code}: {message}") from None
    except urllib.error.URLError as exc:
        raise PipelineError(f"Could not reach Gemini API: {exc.reason}") from None
    except TimeoutError:
        raise PipelineError("Gemini API request timed out. No output was saved.") from None
    except (json.JSONDecodeError, UnicodeDecodeError):
        raise PipelineError("Gemini returned a response that was not valid JSON.") from None

    candidates = payload.get("candidates", [])
    if not candidates:
        feedback = payload.get("promptFeedback", {})
        block_reason = feedback.get("blockReason", "No candidate returned.")
        raise PipelineError(f"Gemini did not return a script: {block_reason}")

    parts = candidates[0].get("content", {}).get("parts", [])
    result = "\n".join(part.get("text", "") for part in parts if isinstance(part, dict))
    if not result.strip():
        raise PipelineError("Gemini returned an empty text response.")
    return result.strip()


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Generate a draft documentary script from an approved source pack."
    )
    parser.add_argument("--story-id", help="Story ID from config/channel.json (defaults to first_story.id).")
    parser.add_argument("--model", default=os.environ.get("GEMINI_MODEL", DEFAULT_MODEL))
    args = parser.parse_args()

    try:
        channel = read_json(CHANNEL_FILE)
        pipeline = read_json(PIPELINE_FILE)
        if pipeline.get("publish_mode") != "MANUAL_REVIEW":
            raise PipelineError("Safety stop: publish_mode must remain MANUAL_REVIEW.")
        if pipeline.get("safety", {}).get("auto_publish") is not False:
            raise PipelineError("Safety stop: auto_publish must be false.")
        required_safety = (
            "defensive_educational_framing",
            "no_actionable_unauthorized_intrusion",
            "no_malware_deployment_instructions",
            "no_credential_theft_instructions",
            "no_evasion_or_persistence_guidance",
            "protect_personal_and_confidential_data",
        )
        safety = pipeline.get("safety", {})
        disabled = [key for key in required_safety if safety.get(key) is not True]
        if disabled:
            raise PipelineError(
                "Safety stop: required cybersecurity safeguards must be enabled: "
                + ", ".join(disabled)
            )

        story = channel.get("first_story", {})
        story_id = args.story_id or story.get("id")
        if not story_id:
            raise PipelineError("No story ID was supplied or configured.")
        if story_id != story.get("id"):
            raise PipelineError("This initial generator only supports the configured first_story.")

        source_pack, _ = load_approved_sources(story_id)

        # Explicit opt-in is required because Free Tier prompts/responses may be
        # used by Google to improve products. This is checked before any request.
        if os.environ.get("ALLOW_GEMINI_FREE_TIER_DATA_USE") != "YES":
            raise PipelineError(
                "No API request was made. Review Google's Gemini API Free Tier data-use terms. "
                "If you accept them, set ALLOW_GEMINI_FREE_TIER_DATA_USE=YES for this run."
            )

        api_key = os.environ.get("GEMINI_API_KEY")
        if not api_key:
            raise PipelineError("GEMINI_API_KEY is not available in the environment.")

        prompt_template = PROMPT_FILE.read_text(encoding="utf-8")
        prompt = build_prompt(channel, story, source_pack, prompt_template)
        print(f"Generating a draft for {story_id} with model {args.model}...")
        generated = call_gemini(prompt, args.model, api_key)

        output_dir = ROOT / "workspace" / "stories" / story_id / "script"
        output_dir.mkdir(parents=True, exist_ok=True)
        output_file = output_dir / "story_script.md"
        if output_file.exists():
            raise PipelineError(
                f"Output already exists: {output_file.relative_to(ROOT)}. "
                "Move it aside or review it before generating a replacement."
            )

        header = (
            "# DRAFT — REQUIRES HUMAN REVIEW\n\n"
            f"> Story ID: {story_id}\n"
            f"> Model: {args.model}\n"
            f"> Generated: {datetime.now(timezone.utc).isoformat()}\n"
            "> Status: NOT APPROVED FOR NARRATION OR PUBLICATION\n\n"
            "---\n\n"
        )
        output_file.write_text(header + generated + "\n", encoding="utf-8")
        print(f"Draft saved to: {output_file.relative_to(ROOT)}")
        print("Next: verify every claim against the approved sources before approving the script.")
        return 0

    except (PipelineError, OSError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
