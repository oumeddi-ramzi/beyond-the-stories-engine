# Beyond The Stories

**Every Story Holds a Lesson.**

A cloud-first, review-controlled production engine for cinematic documentaries
about technology and cybersecurity.

## Channel identity

- **Topic:** Technology & Cybersecurity
- **Language:** English
- **Format:** Cinematic Documentary
- **Narration direction:** Deep male English narrator
- **Publishing:** Manual review only

## Content pillars

- Cybersecurity incidents and digital investigations
- How technology and digital systems work
- Cyber threats explained from a defensive perspective
- Privacy, digital safety, and practical protection
- The history and future of technology

## Editorial and safety principles

- Prefer primary technical reports, official advisories, standards bodies,
  vendor incident reports, peer-reviewed research, and reputable journalism.
- Verify technical claims and distinguish confirmed facts from allegations.
- Do not invent incidents, quotations, statistics, attribution, or technical details.
- Keep cybersecurity coverage educational and defensive.
- Do not provide actionable unauthorized intrusion, credential theft, malware
  deployment, stealth, persistence, or evasion instructions.
- Never expose personal data, credentials, private keys, or confidential material.
- Require human review of sources, scripts, and final videos.
- No automatic publishing.

## First episode

The first Technology & Cybersecurity episode topic is not selected yet.

## Repository structure

```text
.
├── .github/
│   └── workflows/
│       └── validate.yml
├── config/
│   ├── channel.json
│   └── pipeline.json
├── pipeline/
├── prompts/
├── scripts/
├── templates/
└── workspace/ (generated locally; ignored by Git)
```

## Validate locally

Requires Python 3. Run:

```bash
python scripts/check_config.py
```

The GitHub Actions workflow runs this validation on pushes and pull requests
to `main`, and can also be started manually.

## Secrets and publishing

- Never commit API keys, passwords, OAuth tokens, or `.env` files.
- Generated media and temporary files belong outside version control.
- No automatic YouTube upload or publishing is configured.
- Human approval remains required before publication.

## Current status

The channel identity and editorial prompts are configured for Technology &
Cybersecurity. The script-generation pipeline is being developed in stages.
Research, source approval, narration, visuals, assembly, and final review remain
separate stages with human approval gates.
