import { TestBed } from '@angular/core/testing';
import { CodeTabsComponent } from './code-tabs.component';

describe('CodeTabsComponent', () => {
  async function copyWith(writeText: (text: string) => Promise<void>) {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    const fixture = TestBed.createComponent(CodeTabsComponent);
    await fixture.componentInstance.copy('const a = 1;');
    return fixture.componentInstance;
  }

  it('copies the code and says so', async () => {
    let copied = '';
    const tabs = await copyWith(async (text) => {
      copied = text;
    });

    expect(copied).toBe('const a = 1;');
    expect(tabs.status()).toBe('Copied');
  });

  it('says when copying failed', async () => {
    const tabs = await copyWith(() => Promise.reject(new Error('denied')));

    expect(tabs.status()).toBe('Copy failed');
  });
});
