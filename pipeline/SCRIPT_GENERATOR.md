# Script Generator

The first executable provider adapter uses the Gemini Developer API through
Python's standard library. It does not require a third-party Python package.

## Safety gates

The generator refuses to call Gemini unless:

1. Pipeline publishing remains `MANUAL_REVIEW` and auto-publishing is disabled.
2. Cybersecurity safeguards remain enabled in `config/pipeline.json`.
3. A human-reviewed source pack exists at
   `workspace/stories/<story-id>/research/approved_sources.json`.
4. The source pack and every source entry have `approval_status` /
   `verification_status` set to `APPROVED`.
5. The operator explicitly sets
   `ALLOW_GEMINI_FREE_TIER_DATA_USE=YES`.
6. `GEMINI_API_KEY` is available as an environment variable.

**Data-use notice:** Gemini API Free Tier content may be used by Google to
improve its products. Review Google's current terms and privacy disclosures
before opting in. Never send credentials, personal data, or confidential
incident material.

## Prepare the source pack

Copy `templates/approved_sources.example.json` to:

```text
workspace/stories/TECH-001/research/approved_sources.json
```

Add exact source titles, canonical references, publication dates, concise
claim-supporting excerpts, and limitations. Prefer original technical reports,
official advisories, government cybersecurity agencies, standards bodies,
vendor incident reports, peer-reviewed research, and reputable journalism.

Keep all approval statuses as `PENDING_REVIEW` until a human editor checks
the sources and confirms the claims. Do not mark a source approved merely to
bypass the gate. The generator is not a research or fact-checking system.

## Run locally

Read the API key interactively into the environment rather than placing it in
a file or shell command:

```bash
read -rsp "Gemini API key: " GEMINI_API_KEY
export GEMINI_API_KEY
printf '\\n'
export ALLOW_GEMINI_FREE_TIER_DATA_USE=YES
python scripts/generate_script.py
unset GEMINI_API_KEY ALLOW_GEMINI_FREE_TIER_DATA_USE
```

Only set the opt-in variable after reviewing and accepting Google's current
Free Tier data-use terms. No API request is made without it.

Select a supported model using `GEMINI_MODEL` or `--model`. The default is
`gemini-3.8-flash` at the time this configuration was updated; model IDs,
availability, and terms can change.

## Output

A successful run creates:

`workspace/stories/TECH-001/script/story_script.md`

The workspace is ignored by Git. Existing output is never overwritten.
Every result is a draft requiring human source and script review. It cannot
trigger narration, video assembly, or publication.
