# Scene Breakdown Prompt

Convert an **approved** Beyond The Stories script into ordered production
scenes. Support animated explainers, cybersecurity documentaries, and
consumer electronics reviews. Do not add facts or claims absent from the
approved script and source pack.

Return valid JSON with this shape:

{
  "story_id": "TECH-001",
  "title": "Approved episode title",
  "aspect_ratio": "16:9",
  "scenes": [
    {
      "scene_id": "SCENE-001",
      "order": 1,
      "narration": "Exact narration excerpt from the approved script.",
      "estimated_duration_seconds": 12,
      "on_screen_text": ["Key term", "Short definition"],
      "caption_keywords": ["KEY TERM"],
      "visual_direction": "Cinematic description of the scene.",
      "animation_direction": "Describe motion, transitions, labels, and timing.",
      "image_prompt": "A detailed prompt for a safe illustrative visual.",
      "product_shots": [],
      "source_ids": ["SOURCE-001"],
      "review_status": "PENDING"
    }
  ]
}

## Rules

- Preserve approved narration verbatim.
- Every factual scene must include its source IDs.
- Captions must match the narration exactly; do not paraphrase spoken words
  inside subtitle text. Keep captions readable and synchronized.
- Use on-screen text for short definitions, specifications, units, and labels.
- Keep one key idea per animated sequence; avoid clutter and excessive motion.
- Animation may include 2D motion graphics, 3D component visualization,
  diagrams, charts, kinetic typography, and clearly labelled reconstructions.
- Technical diagrams must be conceptually accurate and must not imply a
  fictional interface is a real product interface.
- For product reviews, specify relevant shots such as exterior angles,
  ports, display close-ups, included accessories, and component details.
  Do not invent physical product footage or claim a test was performed.
- Use authorized product images/footage or clearly labelled illustrative
  renders. Respect copyright and licensing.
- Do not display real credentials, personal data, private keys, or confidential
  company information.
- Do not create visuals that teach unauthorized intrusion, credential theft,
  malware deployment, evasion, or exfiltration.
- Clearly label illustrative reconstructions when needed.
- Use sequential scene IDs and order values.
- Return JSON only, with no Markdown fences.
