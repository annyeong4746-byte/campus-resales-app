import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import axe from 'axe-core';
import { App } from '../App';

/**
 * 접근성 자동 검사 (axe-core, WCAG 2.1 A · AA 규칙)
 * jsdom은 화면을 그리지 않아서 글자 대비(color-contrast)는 여기서 잴 수 없음 → 브라우저 검사(보고 11)로 따로 확인.
 */
async function runAxe(container: HTMLElement) {
  const result = await axe.run(container, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    rules: { 'color-contrast': { enabled: false } },
  });
  return result.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length}곳)`);
}

describe('접근성 (axe-core)', () => {
  it('홈에 WCAG A · AA 위반이 없다', async () => {
    window.location.hash = '#/';
    const { container } = render(<App />);
    expect(await runAxe(container)).toEqual([]);
  });

  it('홈 · 펼침에 WCAG A · AA 위반이 없다', async () => {
    window.location.hash = '#/home/expanded';
    const { container } = render(<App />);
    expect(await runAxe(container)).toEqual([]);
  });
});
