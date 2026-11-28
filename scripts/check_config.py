#!/usr/bin/env python3
"""Validate the technology and cybersecurity channel configuration."""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONFIG_PATH = ROOT / "config" / "channel.json"
PIPELINE_PATH = ROOT / "config" / "pipeline.json"


def load_json(path: Path) -> dict:
    try:
        with path.open("r", encoding="utf-8") as file:
            return json.load(file)
    except FileNotFoundError:
        raise ValueError(f"Configuration file not found: {path.relative_to(ROOT)}")
    except json.JSONDecodeError as error:
        raise ValueError(
            f"Invalid JSON in {path.relative_to(ROOT)} at line "
            f"{error.lineno}, column {error.colno}: {error.msg}"
        )


def main() -> int:
    try:
        config = load_json(CONFIG_PATH)
        pipeline = load_json(PIPELINE_PATH)
        required = (
            "channel_name", "channel_topic", "language",
            "video_style", "publish_mode", "editorial_policy"
        )
        missing = [key for key in required if not config.get(key)]
        if missing:
            raise ValueError("Missing required channel keys: " + ", ".join(missing))

        if config["channel_topic"] != "Technology, Cybersecurity & Consumer Electronics":
            raise ValueError("Channel topic must remain Technology, Cybersecurity & Consumer Electronics.")
        if config["publish_mode"] != "MANUAL_REVIEW":
            raise ValueError("Publishing must remain MANUAL_REVIEW.")
        if pipeline.get("publish_mode") != "MANUAL_REVIEW":
            raise ValueError("Pipeline publishing must remain MANUAL_REVIEW.")
        if pipeline.get("safety", {}).get("auto_publish") is not False:
            raise ValueError("Automatic publishing must remain disabled.")

        policy = config["editorial_policy"]
        required_policy = (
            "prioritize_primary_sources",
            "verify_technical_claims",
            "distinguish_confirmed_facts_from_allegations",
            "do_not_publish_unverified_breach_claims",
            "do_not_expose_personal_or_confidential_data",
            "do_not_provide_actionable_unauthorized_intrusion_guidance",
            "do_not_provide_malware_deployment_or_credential_theft_instructions",
        )
        missing_policy = [key for key in required_policy if policy.get(key) is not True]
        if missing_policy:
            raise ValueError("Required editorial safeguards must be true: " + ", ".join(missing_policy))

        print("Configuration is valid.")
        print(f"Channel: {config['channel_name']}")
        print(f"Topic: {config['channel_topic']}")
        print(f"Publishing: {config['publish_mode']}")
        return 0
    except ValueError as error:
        print(f"ERROR: {error}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
