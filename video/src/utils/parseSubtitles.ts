import type {CaptionCue, CaptionWord} from "../components/AnimatedCaptions";

export type SubtitleFormat = "srt" | "vtt";

type ParsedSubtitle = {
  startSeconds: number;
  endSeconds: number;
  text: string;
};

const TIMESTAMP_PATTERN = /^(?:(\d+):)?(\d{2}):(\d{2})[,.](\d{3})$/;

function timestampToSeconds(value: string): number | null {
  const match = value.trim().match(TIMESTAMP_PATTERN);
  if (!match) return null;

  const hours = Number(match[1] ?? 0);
  const minutes = Number(match[2]);
  const seconds = Number(match[3]);
  const milliseconds = Number(match[4]);

  if (minutes > 59 || seconds > 59) return null;
  return hours * 3600 + minutes * 60 + seconds + milliseconds / 1000;
}

function decodeBasicEntities(value: string): string {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'");
}

function cleanSubtitleText(lines: string[]): string {
  return decodeBasicEntities(
    lines
      .join(" ")
      .replace(/<[^>]*>/g, "")
      .replace(/\{\\an\d+\}/g, "")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

function parseBlocks(source: string): ParsedSubtitle[] {
  const normalized = source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const blocks = normalized.split(/\n\s*\n/);
  const subtitles: ParsedSubtitle[] = [];

  for (const block of blocks) {
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    if (!lines.length || lines[0].startsWith("WEBVTT") || lines[0].startsWith("NOTE")) {
      continue;
    }

    const timingIndex = lines.findIndex((line) => line.includes("-->"));
    if (timingIndex < 0) continue;

    const [rawStart, rawEndWithSettings] = lines[timingIndex].split("-->");
    const rawEnd = rawEndWithSettings?.trim().split(/\s+/)[0];
    if (!rawStart || !rawEnd) continue;

    const startSeconds = timestampToSeconds(rawStart);
    const endSeconds = timestampToSeconds(rawEnd);
    const text = cleanSubtitleText(lines.slice(timingIndex + 1));

    if (startSeconds === null || endSeconds === null || endSeconds <= startSeconds || !text) {
      continue;
    }

    subtitles.push({startSeconds, endSeconds, text});
  }

  return subtitles.sort((a, b) => a.startSeconds - b.startSeconds);
}

/**
 * Converts SRT or WebVTT subtitles into Remotion frame-based caption cues.
 *
 * Subtitle formats provide cue-level timing, not word-level alignment. This
 * helper distributes each cue's words evenly across its duration as an
 * estimate. Use provider word timestamps or manually reviewed timings when
 * precise karaoke-style synchronization is required.
 */
export function parseSubtitlesToCues(
  source: string,
  fps: number,
  format?: SubtitleFormat,
): CaptionCue[] {
  if (!Number.isFinite(fps) || fps <= 0) {
    throw new Error("fps must be a positive number.");
  }

  const detectedFormat =
    format ?? (/^\s*WEBVTT/m.test(source.replace(/^\uFEFF/, "")) ? "vtt" : "srt");

  if (detectedFormat !== "srt" && detectedFormat !== "vtt") {
    throw new Error("Unsupported subtitle format. Use SRT or VTT.");
  }

  return parseBlocks(source).map((subtitle): CaptionCue => {
    const startFrame = Math.max(0, Math.floor(subtitle.startSeconds * fps));
    const endFrame = Math.max(startFrame, Math.ceil(subtitle.endSeconds * fps) - 1);
    const words = subtitle.text.split(/\s+/);
    const frameCount = endFrame - startFrame + 1;

    const timedWords: CaptionWord[] = words.map((word, index) => {
      const wordStart = startFrame + Math.floor((index * frameCount) / words.length);
      const nextWordStart =
        startFrame + Math.floor(((index + 1) * frameCount) / words.length);

      return {
        text: word,
        startFrame: wordStart,
        endFrame: Math.max(wordStart, Math.min(endFrame, nextWordStart - 1)),
      };
    });

    return {startFrame, endFrame, words: timedWords};
  });
}
