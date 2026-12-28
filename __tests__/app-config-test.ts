import { expo } from '../app.json';

describe('app config', () => {
  it('targets Android with the agreed package name', () => {
    expect(expo.android.package).toBe('com.reyhanuko.flashcardia');
    expect(expo).not.toHaveProperty('ios');
    expect(expo).not.toHaveProperty('web');
  });
});
