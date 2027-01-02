export const deckError = (name: string) => (name.trim() ? null : 'Give the deck a name.');

export function cardError(c: { front_text: string; front_image: string | null; back_text: string; back_image: string | null }) {
  if (!c.front_text.trim() && !c.front_image) return 'The front needs text or an image.';
  if (!c.back_text.trim() && !c.back_image) return 'The back needs text or an image.';
  return null;
}

export const parseAnswers = (text: string) => text.split('\n').map((a) => a.trim()).filter(Boolean);
