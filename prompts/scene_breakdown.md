# Scene Breakdown Prompt

Convert an **approved** technology or cybersecurity documentary narration into
an ordered sequence of production scenes. Do not add facts, claims, dialogue,
or technical procedures absent from the approved script.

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
      "visual_direction": "A cinematic description of a safe illustrative environment.",
      "image_prompt": "A detailed cinematic prompt for a non-sensitive illustrative visual.",
      "source_ids": ["SOURCE-001"],
      "review_status": "PENDING"
    }
  ]
}

## Rules

- Preserve the approved narration verbatim.
- Every factual scene must include its source IDs.
- Do not invent people, dialogue, events, interfaces, or technical details.
- Do not display real credentials, personal data, private keys, internal
  company information, or identifiable victims without explicit authorization.
- Use fictional, non-functional interface mockups for visual explanations.
- Do not create visuals that teach a viewer how to break into systems, steal
  credentials, deploy malware, evade detection, or exfiltrate data.
- For attack scenes, use high-level conceptual imagery and focus on impact,
  investigation, detection, and defense rather than reproducible steps.
- Do not show working exploit code, operational attack commands, or
  step-by-step intrusion workflows.
- Clearly label illustrative reconstructions when needed.
- Use sequential scene IDs and order values.
- Return JSON only, with no Markdown fences.
