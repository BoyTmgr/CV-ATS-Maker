export type TextSegment =
  | { type: 'text'; text: string }
  | { type: 'link'; label: string; href: string };

export function normalizeHref(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return /^(https?|mailto|tel):/i.test(trimmed) ? trimmed : null;
  }

  return `https://${trimmed}`;
}

export function normalizeEmailHref(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed || !trimmed.includes('@')) return null;
  return `mailto:${trimmed}`;
}

export function parseInlineLinks(text: string): TextSegment[] {
  const regex = /\[([^\]]+)\]\(((?:[^()\s]+|\([^()\s]*\))+)\)/g;
  const segments: TextSegment[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(regex)) {
    const matchIndex = match.index ?? 0;
    if (matchIndex > lastIndex) {
      segments.push({ type: 'text', text: text.slice(lastIndex, matchIndex) });
    }

    const label = match[1];
    const href = normalizeHref(match[2]);
    if (href) {
      segments.push({ type: 'link', label, href });
    } else {
      segments.push({ type: 'text', text: match[0] });
    }

    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', text: text.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ type: 'text', text }];
}
