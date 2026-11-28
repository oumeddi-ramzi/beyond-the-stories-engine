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

All timing values are Remotion frames, not seconds. Convert timestamps using the composition FPS before passing cues. Caption text should match the approved narration verbatim. SRT/VTT-to-frame conversion can be added as a separate local utility later; no AssemblyAI request is made by these components.
