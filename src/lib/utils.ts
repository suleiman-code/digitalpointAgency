import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import DOMPurify from "dompurify";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['p', 'br', 'b', 'i', 'u', 'em', 'strong', 'a', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'span', 'div', 'img', 'sub', 'sup', 's', 'strike', 'pre', 'code'],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'src', 'alt', 'class', 'style', 'color', 'size'],
  });
}

/** When CMS/API omits `image`, avoid `<img src="">` (React warns + bad network behaviour). */
export const FALLBACK_BLOG_IMAGE =
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200";

export const FALLBACK_SERVICE_IMAGE = "/SEO.png";

export function safeImageSrc(src: string | undefined | null, fallback: string): string {
  const s = typeof src === "string" ? src.trim() : "";
  return s || fallback;
}

/** Strip all HTML tags and return plain text — safe for card previews/excerpts */
export function stripHtml(html: string): string {
  if (!html) return '';
  return html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/?(p|div|li|h[1-6]|blockquote)[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Split excerpt vs main body so we never render the same HTML twice (e.g. services with only `desc`). */
export function getRichContentParts(item: {
  excerpt?: string;
  desc?: string;
  content?: string;
}): { showExcerpt: boolean; excerptHtml: string; mainHtml: string } {
  const bodyRaw = item.desc || item.content || "";
  const excerptRaw = (item.excerpt || "").trim();
  const excerptText = stripHtml(excerptRaw).trim();
  const bodyText = stripHtml(bodyRaw).trim();
  const duplicate =
    excerptText.length > 0 && bodyText.length > 0 && excerptText === bodyText;
  const showExcerpt = excerptText.length > 0 && !duplicate;
  const mainHtml =
    bodyRaw || (!showExcerpt && excerptRaw ? excerptRaw : "");
  return { showExcerpt, excerptHtml: excerptRaw, mainHtml };
}
