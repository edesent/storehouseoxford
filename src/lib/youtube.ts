import { church } from "@/lib/site";

/**
 * Their YouTube channel, read on the server so the home page shows what is
 * really there: a live stream only while one is on, the newest upload once
 * one exists, and nothing pretending otherwise (the channel had no videos on
 * 2026-12-02). Any YouTube failure just means "nothing to show".
 */

export type Video = { id: string; title: string; published: string };

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

/** The newest upload, from the channel's public RSS feed. */
export async function latestVideo(): Promise<Video | null> {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${church.youtubeChannelId}`,
      { next: { revalidate: 1800 }, signal: AbortSignal.timeout(5000) },
    );
    if (!res.ok) return null;
    const xml = await res.text();
    const entry = xml.match(/<entry>([\s\S]*?)<\/entry>/)?.[1];
    if (!entry) return null;
    const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
    const title = entry.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
    const published = entry.match(/<published>([^<]+)<\/published>/)?.[1] ?? "";
    return id ? { id, title: decode(title), published } : null;
  } catch {
    return null;
  }
}

/** The video id of a stream that is live right now, if any. */
export async function liveNow(): Promise<string | null> {
  try {
    const res = await fetch(`https://www.youtube.com/channel/${church.youtubeChannelId}/live`, {
      headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "en-US" },
      next: { revalidate: 120 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const html = await res.text();
    if (!/"isLiveNow":true/.test(html)) return null;
    return html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"/)?.[1] ?? null;
  } catch {
    return null;
  }
}
