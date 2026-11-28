# Scene Engine

The Scene Engine composes an episode from ordered, frame-based scene definitions.

## Files

- `SceneEngine.tsx`: renders scenes sequentially with Remotion `Sequence`.
- `../types/scene.ts`: TypeScript contracts for scenes, diagram nodes, and connectors.
- `../data/sampleScenes.ts`: local example timeline.

## Scene contract

Each scene defines:

- A stable `id` and a readable `title`.
- `durationInFrames`, measured in frames at the composition FPS.
- A visual definition. The first supported visual is `flow-diagram`.
- Optional caption cues. Their frame values are relative to the beginning of that scene.
- Optional eyebrow and footer labels.

The engine calculates each scene's start frame from the sum of all preceding scene durations. The composition duration should use `getSceneEngineDuration(scenes)` so the timeline and composition stay aligned.

## Add a scene

Add a new object to `src/data/sampleScenes.ts`. Keep IDs unique, keep narration captions verbatim, and set caption timings relative to that scene. For a 30 FPS composition, 30 frames equal one second.

## Current boundaries

- Rendering is local Remotion composition code only.
- No narration audio is loaded or generated yet.
- No provider APIs, uploads, cloud rendering, or publishing are called.
- The sample captions are hand-authored demonstration data.
- Only the `flow-diagram` visual kind is currently implemented; other visual kinds should be added deliberately with their own typed data contracts and renderer.

This is a code scaffold. Dependencies have not been installed and rendering has not been run.
