import { cardError, deckError, parseAnswers } from '../src/lib/validate';

const empty = { front_text: '', front_image: null, back_text: '', back_image: null };

describe('input rules', () => {
  it('requires a deck name', () => {
    expect(deckError('  ')).not.toBeNull();
    expect(deckError('Bio')).toBeNull();
  });
  it('requires text or an image on each side', () => {
    expect(cardError(empty)).toMatch('front');
    expect(cardError({ ...empty, front_text: 'a' })).toMatch('back');
    expect(cardError({ ...empty, front_image: 'a.jpg', back_text: 'b' })).toBeNull();
  });
  it('reads one accepted answer per line', () => {
    expect(parseAnswers(' a \n\nb')).toEqual(['a', 'b']);
  });
});
