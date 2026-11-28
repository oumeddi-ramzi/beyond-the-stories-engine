import type {SceneDefinition} from "../types/scene";

export const sampleScenes: SceneDefinition[] = [
  {
    id: "network-request",
    eyebrow: "BEYOND THE STORIES",
    title: "Every connection starts with a request",
    durationInFrames: 240,
    visual: {
      kind: "flow-diagram",
      nodes: [
        {id: "device", label: "YOUR DEVICE", detail: "Creates a request", accent: "yellow"},
        {id: "router", label: "ROUTER", detail: "Forwards traffic", accent: "blue"},
        {id: "server", label: "SERVER", detail: "Receives the request", accent: "neutral"},
      ],
      connectors: [
        {from: "device", to: "router", label: "DATA", color: "#58A6FF"},
        {from: "router", to: "server", label: "PACKETS", color: "#58A6FF"},
      ],
    },
    captions: [
      {
        startFrame: 30,
        endFrame: 105,
        words: [
          {text: "Every", startFrame: 30, endFrame: 43},
          {text: "connection", startFrame: 44, endFrame: 65, emphasis: true},
          {text: "starts", startFrame: 66, endFrame: 78},
          {text: "with", startFrame: 79, endFrame: 90},
          {text: "a", startFrame: 91, endFrame: 95},
          {text: "request.", startFrame: 96, endFrame: 105},
        ],
      },
    ],
  },
  {
    id: "routing",
    eyebrow: "FOLLOW THE DATA",
    title: "Routers help data find its destination",
    durationInFrames: 240,
    visual: {
      kind: "flow-diagram",
      nodes: [
        {id: "incoming", label: "INCOMING", detail: "Packet arrives", accent: "neutral"},
        {id: "decision", label: "ROUTER", detail: "Checks the route", accent: "yellow"},
        {id: "outgoing", label: "NEXT HOP", detail: "Packet moves on", accent: "blue"},
      ],
      connectors: [
        {from: "incoming", to: "decision", label: "PACKET"},
        {from: "decision", to: "outgoing", label: "NEXT ROUTE"},
      ],
    },
    captions: [
      {
        startFrame: 35,
        endFrame: 115,
        words: [
          {text: "Routers", startFrame: 35, endFrame: 53, emphasis: true},
          {text: "help", startFrame: 54, endFrame: 65},
          {text: "data", startFrame: 66, endFrame: 79},
          {text: "find", startFrame: 80, endFrame: 91},
          {text: "its", startFrame: 92, endFrame: 99},
          {text: "destination.", startFrame: 100, endFrame: 115},
        ],
      },
    ],
  },
];
