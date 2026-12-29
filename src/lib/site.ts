import { getCollection, getEntry } from "astro:content";

export async function getSettings() {
  const entry = await getEntry("settings", "site");
  if (!entry) throw new Error("Missing src/content/settings/site.json");
  return entry.data;
}

export async function getPage(slug: string) {
  const entry = await getEntry("pages", slug);
  if (!entry) throw new Error(`Missing src/content/pages/${slug}.md`);
  return entry;
}

export async function getPrograms() {
  return (await getCollection("programs")).sort((a, b) => a.data.order - b.data.order);
}

export async function getLeaders() {
  return (await getCollection("leaders")).sort((a, b) => a.data.order - b.data.order);
}

export async function getEvents() {
  return (await getCollection("events")).sort((a, b) => a.data.order - b.data.order);
}

export async function getClubs() {
  return (await getCollection("clubs"))
    .filter((club) => club.data.active)
    .sort((a, b) => a.data.name.localeCompare(b.data.name));
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function plainText(markdown: string) {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function videoEmbed(link: string) {
  try {
    const url = new URL(link);
    const host = url.hostname.replace(/^www\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = url.pathname.slice(1);
    if (host === "youtube.com" || host === "m.youtube.com") {
      id = url.searchParams.get("v") ?? url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] ?? null;
    }
    if (id && /^[\w-]{6,}$/.test(id)) return `https://www.youtube-nocookie.com/embed/${id}`;
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const vimeo = url.pathname.match(/(\d+)/)?.[1];
      if (vimeo) return `https://player.vimeo.com/video/${vimeo}?dnt=1`;
    }
  } catch {
    return undefined;
  }
  return undefined;
}
