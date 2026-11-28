# Provider integration boundaries

The selected providers are Remotion (animation), ElevenLabs (narration), and
AssemblyAI (captions). This repository is currently in configuration-only mode.

## Hard safety rules

- Do not make provider API requests during setup, validation, or tests.
- Do not consume free-tier credits or start paid jobs without explicit user approval.
- Provider adapters must fail closed unless an explicit per-run approval flag is present.
- Never place API keys in source files, command-line arguments, fixtures, or logs.
- Keep generated audio, transcripts, and rendered media in the ignored workspace.
- Keep final video approval and publishing manual.

## Planned adapter contracts

- ElevenLabs: approved script text in, audio file out; no call until authorized.
- AssemblyAI: approved audio asset in, timestamped transcript and SRT/VTT out;
  no upload or transcription until authorized.
- Remotion: local composition rendering from synthetic/original assets. Cloud
  rendering infrastructure must be cost-reviewed before provisioning.

## Current implementation status

- Remotion project scaffold: added; dependencies not installed and no render run.
- ElevenLabs adapter: not implemented; credentials not requested.
- AssemblyAI adapter: not implemented; credentials not requested.
- Cloud worker: not provisioned.
- Provider API calls: disabled.
