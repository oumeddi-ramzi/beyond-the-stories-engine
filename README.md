# Beyond The Stories

**Technology Explained. Innovation Reviewed. Security Uncovered.**

A cloud-first, review-controlled production engine for technology,
cybersecurity, animated explainers, and consumer electronics reviews.

## Channel identity

- **Topic:** Technology, Cybersecurity & Consumer Electronics
- **Language:** English
- **Formats:** Animated Explainers, Cinematic Documentaries,
  Cybersecurity Breakdowns, Consumer Electronics Reviews, Short-form Tech Facts
- **Narration:** Deep male English narrator
- **Visual style:** 2D Motion Graphics
- **Visual language:** Animated shapes, arrows, diagrams, charts, process
  flows, layered 2D device illustrations, and kinetic typography
- **Product reviews:** Real product photography/footage when verified and
  properly sourced; no fabricated product shots or test results
- **Captions:** Synchronized English captions, highlighted technical terms,
  and subtitle-file delivery
- **Publishing:** Manual review only

## Content pillars

1. Animated explanations of technology terms and concepts.
2. Cybersecurity education, digital investigations, and defensive security.
3. Research-based reviews of phones, computers, components, displays,
   accessories, and other consumer electronics.
4. Technology documentaries about products, companies, inventions, and events.

## Visual production principles

- Prefer clear 2D diagrams and motion graphics over decorative effects.
- Build technical explanations progressively, one concept at a time.
- Use arrows, labels, timelines, charts, and process flows to make relationships
  and sequences understandable.
- Use kinetic typography to emphasize important terms.
- Avoid 3D animation by default.
- Use real product visuals only when the exact model is verified and the
  footage or image is authorized or properly licensed.

## Product review integrity

- Identify the exact model, variant, market, and review date.
- Separate manufacturer specifications from independent measurements.
- Never invent hands-on tests, benchmark scores, battery life, camera results,
  or personal experience.
- Label specification-based analysis when no physical test was performed.
- Disclose review units, sponsorships, gifts, and affiliate links.
- Date and localize prices.

## Editorial and cybersecurity safety

- Prefer primary sources, official advisories, standards bodies, manufacturer
  documentation, independent labs, peer-reviewed research, and reputable
  journalism.
- Verify technical claims and distinguish confirmed facts from allegations.
- Keep cybersecurity coverage educational and defensive.
- Do not provide actionable unauthorized intrusion, credential theft, malware
  deployment, stealth, persistence, or evasion instructions.
- Never expose personal data, credentials, private keys, or confidential material.
- Require human review of sources, scripts, captions, visuals, and final videos.
- No automatic publishing.

## Production pipeline

Research → Script → Scene breakdown → 2D animation/visuals → Narration →
Captions → Assembly → Human review.

Animation, narration, captions, and video assembly are configured as planned
stages; providers still need to be selected and tested.

## Validate locally

Requires Python 3:

```bash
python scripts/check_config.py
```

The GitHub Actions workflow runs validation on pushes and pull requests.

## Secrets and publishing

- Never commit API keys, passwords, OAuth tokens, or `.env` files.
- Generated media and temporary files belong in the ignored `workspace/`.
- No automatic YouTube upload or publishing is configured.
- Human approval remains required before publication.
