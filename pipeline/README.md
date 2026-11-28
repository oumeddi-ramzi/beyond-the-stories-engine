# Production Pipeline

The pipeline turns an approved story brief into reviewable production assets.
It is provider-neutral: model, narration, and visual services are adapters, not
hard-coded assumptions.

## Data flow

1. **Research** — collect Quran references and approved tafsir/report references.
   Record the source type and review status for every factual claim.
2. **Script** — produce an English documentary narration draft. Every historical
   claim must map to a source record. Unsupported details must be omitted.
3. **Scenes** — split the approved script into ordered scenes. Each scene stores
   narration, estimated duration, visual direction, image prompt, and source IDs.
4. **Narration** — synthesize approved narration into audio files.
5. **Visuals** — generate or retrieve scene visuals under the editorial rules.
6. **Assembly** — combine approved audio and visuals into a draft video.
7. **Human review** — inspect sources, script, scenes, audio, and final video.
   Publishing is never automatic.

## Workspace layout

Generated assets belong in the ignored `workspace/` directory, not in Git:

```text
workspace/
  stories/<story-id>/
    research/
    script/
    scenes/
    audio/
    visuals/
    render/
    review/
```

## Current implementation boundary

The repository currently contains the channel configuration and a validation
workflow. This document defines the pipeline contract. Provider integrations
must be added only after their free-tier limits, billing requirements, data
handling, and API access have been checked.

## Non-negotiable editorial rules

- Quran is the primary source for Quranic narratives.
- Distinguish Quranic text, tafsir, and historical reports.
- Verify hadith authenticity before relying on a narration.
- Do not invent dialogue or attribute unsupported details to prophets.
- Do not depict prophets.
- Keep source, script, and final-video approval as human review gates.
- Never store API keys, passwords, OAuth tokens, or generated private credentials
  in this repository.
