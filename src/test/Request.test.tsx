import { describe, expect, it } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';

Element.prototype.scrollIntoView = () => {};

function renderAt(hash: string) {
  window.location.hash = hash;
  return render(<App />);
}

describe('구해요 목록 → 글 상세 (2026-12-29)', () => {
  it('글마다 자기 내용이 열린다', async () => {
    const cases: [RegExp, string][] = [
      [/HDMI 젠더/, '젠더 급하게 빌려주실 분!'],
      [/C타입 충전기 내일/, '빌려주세요'],
      [/흰 가운/, '이번 주만 빌려요'],
      [/축구화/, '축구화 270 사요'],
      [/계산기/, '카시오 FX-570 구해요'],
      [/토익/, '사요 (필기 괜찮아요)'],
    ];
    for (const [link, heading] of cases) {
      const user = userEvent.setup();
      const view = renderAt('#/request');
      await user.click(await screen.findByRole('link', { name: link }));
      expect(await screen.findByText(heading)).toBeInTheDocument();
      view.unmount();
    }
  });

  it('목록의 빌려주기 버튼은 글을 먼저 열고, 시트는 글의 빌려주기에서 열린다', async () => {
    const user = userEvent.setup();
    renderAt('#/request');
    await user.click(await screen.findByRole('button', { name: /HDMI 젠더 빌려주실 분 빌려주기/ }));
    await waitFor(() => expect(window.location.hash).toBe('#/urgent/u2'));
    expect(screen.queryByRole('dialog', { name: '대여 요청을 수락할까요?' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '빌려주기' }));
    expect(await screen.findByRole('dialog', { name: '대여 요청을 수락할까요?' })).toBeInTheDocument();
  });

  it('사요 글은 같은 화면에 희망 가격으로 보이고, 채팅하기 · 팔기는 준비 중 안내', async () => {
    const user = userEvent.setup();
    renderAt('#/urgent/s1');
    expect(await screen.findByText('희망 가격')).toBeInTheDocument();
    expect(screen.getByText('거래 시간')).toBeInTheDocument();
    expect(screen.getByText('찾는 물건')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '빌려주기' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '채팅하기' }));
    expect(await screen.findByText('채팅은 준비 중이에요')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '팔기' }));
    expect(await screen.findByText('판매 제안은 준비 중이에요')).toBeInTheDocument();
  });
});

describe('대여 채팅: 대여 진행 중 → 반납 시간 (2026-12-29)', () => {
  it('처음엔 대여 진행 중이고, 잠시 뒤 반납 확인하기가 열린다', async () => {
    renderAt('#/urgent/u2/chat');
    expect(await screen.findByText('대여 진행 중 · 오후 4:00 반납 예정')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '반납 확인하기' })).not.toBeInTheDocument();
    expect(await screen.findByRole('button', { name: '반납 확인하기' }, { timeout: 7000 })).toBeInTheDocument();
    expect(screen.getByText('반납 시간이 됐어요')).toBeInTheDocument();
    expect(screen.getByText('반납 시간이에요 · 오후 4:00')).toBeInTheDocument();
    const banner = screen.getByText('반납 시간이에요 · 오후 4:00').closest('button')!;
    expect(within(banner).queryByText(/남았어요/)).not.toBeInTheDocument();
  }, 10000);
});
