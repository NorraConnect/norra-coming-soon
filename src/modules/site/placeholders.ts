/**
 * True for a text that still waits for the client's content, such as
 * "[Tekst volgt]" or "[logo partner]" (register #22, #27). The website hides
 * such blocks instead of showing an empty frame to testers; once the real text
 * is in messages/site/*.json the block appears by itself.
 */
export function isPlaceholder(text: string): boolean {
  return /^\s*\[[^\]]*\]\.?\s*$/.test(text);
}
