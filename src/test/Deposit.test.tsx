import { describe, expect, it } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';

// jsdom에는 스크롤 함수가 없음 (채팅 화면이 마지막 메시지로 내려갈 때 씀)
Element.prototype.scrollIntoView = () => {};

function renderAt(hash: string) {
  window.location.hash = hash;
  return render(<App />);
}

describe('급구 보증금 (2026-12-15)', () => {
  it('빌려주기 시트의 보증금 칩은 3칸이고 기본 선택은 3~10만 원 · 10,000원이다', async () => {
    renderAt('#/urgent/u1?sheet=lend');
    const sheet = await screen.findByRole('dialog', { name: '대여 요청을 수락할까요?' });
    expect(within(sheet).getByText('새로 사면 얼마짜리 물건인가요?')).toBeInTheDocument();
    const group = within(sheet).getByRole('group', { name: '물건 값 구간 (보증금)' });
    const chips = within(group).getAllByRole('button');
    expect(chips).toHaveLength(3);
    expect(chips.map((c) => c.getAttribute('aria-pressed'))).toEqual(['false', 'true', 'false']);
    expect(chips[1]).toHaveTextContent('3~10만 원보증금10,000원');
  });

  it('고른 보증금이 대여 채팅 띠와 정산 완료에 그대로 보인다', async () => {
    const user = userEvent.setup();
    renderAt('#/urgent/u1?sheet=lend');
    const sheet = await screen.findByRole('dialog', { name: '대여 요청을 수락할까요?' });
    await user.click(within(sheet).getByRole('button', { name: /10만 원 이상/ }));
    expect(within(sheet).getByRole('button', { name: /10만 원 이상/ })).toHaveAttribute('aria-pressed', 'true');
    await user.click(within(sheet).getAllByRole('button', { name: '빌려주기' }).at(-1)!);
    await waitFor(() => expect(window.location.hash).toBe('#/urgent/u1/chat'));
    expect(await screen.findByText('보증금 30,000원 보관 중')).toBeInTheDocument();
    await user.click(await screen.findByRole('button', { name: '반납 확인하기' }, { timeout: 7000 }));
    await waitFor(() => expect(window.location.hash).toBe('#/urgent/u1/done'));
    expect(await screen.findByText('30,000원 학우에게 반환 완료')).toBeInTheDocument();
  }, 10000);
});

describe('결제 방식 문구 (2026-12-17)', () => {
  it('판매 가격의 칩 제목은 결제 방식이고, 기본 선택은 앱으로 미리 결제다', async () => {
    renderAt('#/sell/price');
    const group = await screen.findByRole('group', { name: '결제 방식' });
    expect(within(group).getByRole('button', { name: '만나서 결제' })).toHaveAttribute('aria-pressed', 'false');
    expect(within(group).getByRole('button', { name: '앱으로 미리 결제' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByText('안전결제')).not.toBeInTheDocument();
  });
});

describe('채팅 목록 → 대여 채팅 (화학과 23)', () => {
  it('화학과 23을 누르면 실험복 대여 채팅이 열리고, 반납 확인하면 정산 완료로 간다', async () => {
    const user = userEvent.setup();
    renderAt('#/chat');
    await user.click(await screen.findByRole('link', { name: /화학과 23/ }));
    await waitFor(() => expect(window.location.hash).toBe('#/urgent/u3/chat'));
    expect(await screen.findByText('화학과 실험복 L사이즈')).toBeInTheDocument();
    expect(screen.getByText('네 1시에 실험복 들고 갈게요!')).toBeInTheDocument();
    await user.click(await screen.findByRole('button', { name: '반납 확인하기' }, { timeout: 7000 }));
    await waitFor(() => expect(window.location.hash).toBe('#/urgent/u3/done'));
    expect(await screen.findByText('반납이 확인됐어요')).toBeInTheDocument();
  }, 10000);

  it('채팅 목록의 모든 대화방 주소가 화면이 있는 주소다 (없으면 홈으로 튕김)', async () => {
    const list = renderAt('#/chat');
    const hrefs = (await screen.findAllByRole('link')).map((a) => a.getAttribute('href') ?? '').filter((h) => h.startsWith('#/chat/') || h.startsWith('#/urgent/'));
    list.unmount();
    expect(hrefs).toHaveLength(5);
    for (const href of hrefs) {
      const view = renderAt(href);
      await new Promise((r) => setTimeout(r, 0));
      expect(window.location.hash).toBe(href);
      view.unmount();
    }
  });
});
