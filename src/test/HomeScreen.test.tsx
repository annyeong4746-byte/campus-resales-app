import { describe, expect, it } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';

function renderAt(hash: string) {
  window.location.hash = hash;
  return render(<App />);
}

describe('홈 (2241:1248)', () => {
  it('급구 카드 2장, 알뜰 매물 4개, 추천 매물 4개를 보여 준다', () => {
    renderAt('#/');
    const urgent = screen.getByRole('region', { name: '지금 급구' });
    expect(within(urgent).getAllByRole('article')).toHaveLength(2);
    const bargains = screen.getByRole('heading', { name: '오늘의 알뜰 매물' }).closest('section')!;
    expect(within(bargains).getAllByRole('article')).toHaveLength(4);
    const recommended = screen.getByRole('heading', { name: '상태 좋은 추천 매물' }).closest('section')!;
    expect(within(recommended).getAllByRole('article')).toHaveLength(4);
  });

  it('가격 · 할인 태그 글자가 Figma와 같다', () => {
    renderAt('#/');
    expect(screen.getByText('6,000원')).toBeInTheDocument();
    expect(screen.getByText('84% 절약')).toBeInTheDocument();
    expect(screen.getByText('5,000원')).toBeInTheDocument();
  });

  it('찜 하트를 누르면 켜지고 다시 누르면 꺼지며, 화면은 그대로다', async () => {
    const user = userEvent.setup();
    renderAt('#/');
    const heart = screen.getByRole('button', { name: '미적분학 개론 8판매 합니다 찜하기' });
    expect(heart).toHaveAttribute('aria-pressed', 'false');
    await user.click(heart);
    expect(heart).toHaveAttribute('aria-pressed', 'true');
    await user.click(heart);
    expect(heart).toHaveAttribute('aria-pressed', 'false');
    expect(window.location.hash).toBe('#/');
  });

  it('키보드 Space · Enter로 찜을 바꿀 수 있다', async () => {
    const user = userEvent.setup();
    renderAt('#/');
    const heart = screen.getByRole('button', { name: '아이패드 에어 5세대 찜하기' });
    heart.focus();
    await user.keyboard(' ');
    expect(heart).toHaveAttribute('aria-pressed', 'true');
    await user.keyboard('{Enter}');
    expect(heart).toHaveAttribute('aria-pressed', 'false');
  });
});

describe('홈 → 홈 · 펼침 (2639:5731) 전환', () => {
  it('카테고리 탭을 누르면 그 탭이 선택되고 펼침 주소로 간다', async () => {
    const user = userEvent.setup();
    renderAt('#/');
    const tab = screen.getByRole('tab', { name: '디지털·IT' });
    await user.click(tab);
    expect(tab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: '전체' })).toHaveAttribute('aria-selected', 'false');
    await waitFor(() => expect(window.location.hash).toBe('#/home/expanded'));
  });

  it('펼침에서 뒤로가기를 누르면 홈으로 돌아온다', async () => {
    const user = userEvent.setup();
    renderAt('#/home/expanded');
    await user.click(screen.getByRole('button', { name: '뒤로가기' }));
    await waitFor(() => expect(window.location.hash).toBe('#/'));
  });

  it('펼침일 때 가려진 사진 영역은 inert, 홈일 때 펼침 상단은 inert', () => {
    renderAt('#/home/expanded');
    expect(screen.getByRole('region', { name: '지금 급구', hidden: true }).closest('[inert]')).not.toBeNull();
    expect(screen.getByRole('button', { name: '뒤로가기' }).closest('[inert]')).toBeNull();
  });

  it('없는 주소는 홈으로 보낸다', async () => {
    renderAt('#/nope');
    await waitFor(() => expect(window.location.hash).toBe('#/'));
  });
});

describe('하단바 (NavBar)', () => {
  // 17 화면 연결: 하단바는 이제 실제로 그 화면으로 이동한다 (이전 1차 범위 규칙을 바꿈)
  it('누른 항목으로 이동하고 그 항목이 선택된다', async () => {
    const user = userEvent.setup();
    renderAt('#/');
    const nav = () => screen.getByRole('navigation', { name: '주요 메뉴' });
    await user.click(within(nav()).getByRole('button', { name: '마이' }));
    await waitFor(() => expect(window.location.hash).toBe('#/my'));
    expect(within(nav()).getByRole('button', { name: '마이' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav()).getByRole('button', { name: '홈' })).not.toHaveAttribute('aria-current');
  });
});

describe('화면 연결', () => {
  it('급구 카드를 누르면 급구 요청 상세로, 빌려주기는 수락 시트로 간다', async () => {
    const user = userEvent.setup();
    renderAt('#/');
    const urgent = screen.getByRole('region', { name: '지금 급구' });
    await user.click(within(urgent).getAllByRole('button', { name: /^빌려주기/ })[0]);
    await waitFor(() => expect(window.location.hash).toBe('#/urgent/u1?sheet=lend'));
    expect(await screen.findByRole('dialog', { name: '대여 요청을 수락할까요?' })).toBeInTheDocument();
  });

  it('바로가기의 캠퍼스 대여소는 대여소 목록으로 간다', async () => {
    const user = userEvent.setup();
    renderAt('#/');
    await user.click(screen.getByRole('button', { name: /캠퍼스 대여소/ }));
    await waitFor(() => expect(window.location.hash).toBe('#/rental'));
    expect(await screen.findByText('모두 대여 중')).toBeInTheDocument();
  });
});
