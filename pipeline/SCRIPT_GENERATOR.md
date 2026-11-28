# Script Generator

The first executable provider adapter uses the Gemini Developer API through
Python's standard library. It does not require a third-party Python package.

## Safety gates

The generator refuses to call Gemini unless all of the following are true:

1. `config/pipeline.json` keeps `MANUAL_REVIEW`, disables auto-publishing,
   and prohibits prophet depiction and invented prophetic dialogue.
2. A human-reviewed source pack exists at
   `workspace/stories/<story-id>/research/approved_sources.json`.
3. The source pack and every source entry have `approval_status` /
   `verification_status` set to `APPROVED`.
4. The operator explicitly sets
   `ALLOW_GEMINI_FREE_TIER_DATA_USE=YES`.
5. `GEMINI_API_KEY` is available as an environment variable.

**Data-use notice:** Gemini API Free Tier content may be used by Google to
improve its products. Review the current Google terms and privacy disclosures
before opting in. Do not send personal, confidential, or sensitive information.

## Prepare the source pack

Copy `templates/approved_sources.example.json` to:

```text
workspace/stories/YUSUF-001/research/approved_sources.json
```

Replace the placeholder excerpt with a verified Quran translation excerpt,
identify the translation edition and translator, and add any separately
reviewed tafsir or reports with their source type clearly labelled. Keep the
approval statuses as `PENDING_REVIEW` until a human editor has checked them.

Do not mark a source approved merely to bypass the gate. The generator only
uses the supplied approved source pack; it is not a research or fact-checking
system.

## Run locally

Set the secret in your shell without placing it in a file or command history.
For example, read it interactively into an environment variable, then run:

```bash
read -rsp "Gemini API key: " GEMINI_API_KEY
export GEMINI_API_KEY
printf '\\n'
export ALLOW_GEMINI_FREE_TIER_DATA_USE=YES
python scripts/generate_script.py
unset GEMINI_API_KEY ALLOW_GEMINI_FREE_TIER_DATA_USE
```

The explicit opt-in above is required only after you have reviewed and accepted
the Free Tier data-use terms. No request is made if the opt-in is absent.

You may select a model supported by your Gemini API project with
`GEMINI_MODEL` or `--model`. The default is `gemini-2.5-flash`; model
availability can vary by project and may change.

## Output

A successful run creates:

`workspace/stories/YUSUF-001/script/story_script.md`

The workspace is ignored by Git. Existing output is never overwritten.
The result is always a draft requiring human source and script review; it
cannot trigger narration, video assembly, or publication.
