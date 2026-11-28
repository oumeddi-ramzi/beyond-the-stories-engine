# Beyond The Stories

**Every Story Holds a Lesson.**

A cloud-first, review-controlled production engine for cinematic documentary videos based on reliable Islamic sources.

## Channel identity

- **Language:** English
- **Format:** Cinematic Documentary
- **Narration direction:** Deep male English narrator
- **Publishing:** Manual review only

## Editorial principles

- Use the Quran as the primary source for Quranic narratives.
- Clearly distinguish Quranic text, established tafsir, and historical reports.
- Verify hadith authenticity before relying on a narration.
- Do not invent dialogue or attribute unsupported details to prophets.
- Do not depict prophets.
- Keep every video subject to human review before publication.

## First story

**The Story of Prophet Yusuf (AS) — From the Dream to the Palace**

Primary Quran reference: Surah Yusuf (12:4–101).

## Repository structure

```text
.
├── .github/
│   └── workflows/
│       └── validate.yml
├── config/
│   └── channel.json
├── scripts/
│   └── check_config.py
└── .gitignore
```

## Validate locally

Requires Python 3. Run:

```bash
python scripts/check_config.py
```

The GitHub Actions workflow runs this validation on pushes and pull requests to `main`, and can also be started manually.

## Security and publishing

- Never commit API keys, passwords, OAuth tokens, or `.env` files.
- Generated media and temporary files belong outside version control.
- No automatic YouTube upload or publishing is configured.
- Human approval remains required before any publication.

## Current status

Initial repository scaffold and channel configuration are in place. Automation integrations, asset generation, narration, editing, and review workflows are planned as separate stages.
