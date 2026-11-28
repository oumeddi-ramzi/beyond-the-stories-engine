# Scene Breakdown Prompt

Convert an **approved** documentary narration into a sequence of production
scenes. Do not add facts or dialogue that are absent from the approved script.

Return valid JSON with this shape:

{
  "story_id": "YUSUF-001",
  "title": "The Story of Prophet Yusuf (AS)",
  "aspect_ratio": "16:9",
  "scenes": [
    {
      "scene_id": "SCENE-001",
      "order": 1,
      "narration": "Exact narration excerpt from the approved script.",
      "estimated_duration_seconds": 12,
      "visual_direction": "A cinematic description of the environment and action.",
      "image_prompt": "A detailed prompt for a symbolic, respectful visual.",
      "source_ids": ["QURAN-12-4"],
      "review_status": "PENDING"
    }
  ]
}

Rules:
- Preserve the approved narration verbatim.
- Every factual scene must include its source IDs.
- Never depict a prophet, including through silhouettes, shadows, reflections,
  or first-person visual stand-ins.
- Use symbolic landscapes, objects, architecture, light, and environmental
  storytelling where a prophet would otherwise appear.
- Do not add invented characters, dialogue, or events.
- Use sequential scene IDs and order values.
- Return JSON only, with no Markdown fences.
