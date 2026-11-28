# Scene Breakdown Prompt

Convert an **approved** Beyond The Stories script into ordered production
scenes. Support animated explainers, cybersecurity documentaries, and
consumer electronics reviews. Do not add facts or claims absent from the
approved script and source pack.

The channel's default visual language is **2D Motion Graphics**. Build scenes
primarily from animated shapes, lines, arrows, icons, diagrams, charts,
process flows, layered 2D illustrations, and kinetic typography. Do not
default to 3D animation.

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
      "visual_direction": "Describe the 2D composition and visual hierarchy.",
      "animation_direction": "Describe shape movement, arrows, diagram builds, transitions, and timing.",
      "image_prompt": "A detailed prompt for a safe illustrative 2D visual.",
      "product_shots": [],
      "source_ids": ["SOURCE-001"],
      "review_status": "PENDING"
    }
  ]
}

## 2D visual direction

- Prefer clean, purposeful 2D motion graphics over decorative animation.
- Use shapes, lines, arrows, icons, labels, diagrams, charts, timelines,
  grids, and process flows to explain how technology works.
- Animate diagrams progressively: introduce one concept at a time, then
  connect the elements so the explanation remains easy to follow.
- Use kinetic typography to emphasize technical terms and short key phrases.
- Use consistent spacing, typography, stroke weights, and visual hierarchy.
- Keep movement smooth and restrained; avoid clutter, excessive transitions,
  and motion that competes with narration.
- Device and hardware concepts may be represented with layered 2D
  illustrations and labelled cutaway-style diagrams.
- Real product photography or footage may be used in reviews when the exact
  product is verified and the visual source is authorized or properly licensed.
- Do not use 3D animation by default. A real product shot is not a reason to
  invent a 3D render.

## Rules

- Preserve approved narration verbatim.
- Every factual scene must include its source IDs.
- Captions must match the narration exactly; do not paraphrase spoken words
  inside subtitle text. Keep captions readable and synchronized.
- Use on-screen text for short definitions, specifications, units, and labels.
- Keep one key idea per animated sequence; avoid clutter and excessive motion.
- Technical diagrams must be conceptually accurate and must not imply a
  fictional interface is a real product interface.
- For product reviews, specify relevant shots such as exterior angles,
  ports, display close-ups, included accessories, and component details.
  Do not invent physical product footage or claim a test was performed.
- Use authorized product images/footage or clearly labelled illustrative
  visuals. Respect copyright and licensing.
- Do not display real credentials, personal data, private keys, or confidential
  company information.
- Do not create visuals that teach unauthorized intrusion, credential theft,
  malware deployment, evasion, or exfiltration.
- Clearly label illustrative reconstructions when needed.
- Use sequential scene IDs and order values.
- Return JSON only, with no Markdown fences.
