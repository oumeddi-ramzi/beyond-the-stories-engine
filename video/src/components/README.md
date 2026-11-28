# Reusable 2D Components

These components are local Remotion building blocks. They do not call external services.

## MotionComponents

- `DiagramNode`: animated technical diagram node with optional detail and accent.
- `FlowArrow`: animated connector arrow with an optional label.
- `SectionLabel`: reusable animated section label.

## AnimatedCaptions

`AnimatedCaptions` displays frame-synchronized caption cues and highlights the word whose timing contains the current frame.

Example:

```tsx
<AnimatedCaptions
  cues={[
    {
      startFrame: 90,
      endFrame: 180,
      words: [
        {text: "Data", startFrame: 90, endFrame: 104, emphasis: true},
        {text: "travels", startFrame: 105, endFrame: 122},
        {text: "in", startFrame: 123, endFrame: 130},
        {text: "small", startFrame: 131, endFrame: 148},
        {text: "packets.", startFrame: 149, endFrame: 180},
      ],
    },
  ]}
/>
```

All timing values are Remotion frames, not seconds. Caption text should match the approved narration verbatim.

## Subtitle timing utility

Use the local `parseSubtitlesToCues` helper to convert SRT or WebVTT text into the cue structure consumed by `AnimatedCaptions`:

```tsx
import {parseSubtitlesToCues} from "../utils/parseSubtitles";

const cues = parseSubtitlesToCues(subtitleFileText, 30, "srt");

// In a Remotion composition:
<AnimatedCaptions cues={cues} />
```

The helper accepts SRT and WebVTT, converts timestamps to Remotion frames using the supplied FPS, and removes common subtitle markup. Standard SRT/VTT files provide cue-level timing only, so word timings are evenly estimated within each cue. This is suitable for a first synchronized caption pass, not precise word-level alignment. For accurate karaoke-style highlighting, use word timestamps from a transcription provider or manually reviewed timings.

This conversion runs locally and makes no AssemblyAI request. No API, upload, or credit usage is involved.
