# Provider Integration Setup

## Approved selections

| Stage | Provider | Budget approach | Current state |
|---|---|---|---|
| 2D animation | Remotion | Open-source framework; rendering infrastructure may cost money | Selected, not installed |
| Narration | ElevenLabs | Free-first evaluation | Selected, not connected |
| Captions | AssemblyAI | Free-first evaluation | Selected, not connected |

## Safety state

This repository is currently in **configuration-only mode**.

- No provider API calls are permitted.
- No API key is requested or stored in source files.
- No media generation, transcription, narration, or rendering job may run.
- Provider stages remain disabled until the user explicitly approves activation.
- Manual review remains mandatory.
- Automatic publishing remains disabled.

## Secrets (names only)

When integration is explicitly authorized, configure these as GitHub Actions repository secrets:

- `ELEVENLABS_API_KEY`
- `ASSEMBLYAI_API_KEY`

Never paste secret values into chat, commit them, print them in logs, or place them in workflow YAML. Existing `GEMINI_API_KEY` is not used by this provider setup.

## Free-first and commercial-use checks

Before using generated output in a public or monetized video:

1. Check the provider's current plan and commercial-use terms.
2. Check attribution, watermark, duration, and usage limits.
3. Check data retention and whether submitted text/audio may be used for model improvement.
4. Confirm that the selected plan permits the intended use.
5. Record the plan and terms review date.

Do not assume that a free trial or free tier permits commercial use. In particular, do not publish ElevenLabs free-plan output commercially unless the current terms explicitly allow it.

## Planned integration sequence

1. Scaffold the Remotion project without calling external APIs.
2. Add local sample compositions using synthetic, original assets.
3. Add provider client adapters with disabled-by-default execution guards.
4. Add explicit approval gates before any paid or free-tier API request.
5. Test rendering locally with sample assets.
6. Configure cloud rendering only after cost and runtime limits are approved.
7. Enable narration and transcription separately, one provider at a time.
8. Keep final export and YouTube publishing behind human approval.

## Current status

This document and `config/providers.json` describe selections only. They do not connect accounts, validate credentials, call APIs, or start billable jobs.
