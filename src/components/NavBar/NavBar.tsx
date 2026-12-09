import { useLayoutEffect, useRef, useState } from 'react';
import homeIcon from '../../assets/icons/nav-home.svg';
import requestIcon from '../../assets/icons/nav-request.svg';
import sellIcon from '../../assets/icons/nav-sell.svg';
import chatIcon from '../../assets/icons/nav-chat.svg';
import userIcon from '../../assets/icons/nav-user.svg';
import { MaskIcon } from '../Icon/MaskIcon';
import styles from './NavBar.module.css';

export type NavKey = 'home' | 'request' | 'sell' | 'chat' | 'my';

const ITEMS: { key: NavKey; label: string; icon: string; iconWidth: string; wide?: boolean }[] = [
  { key: 'home', label: '홈', icon: homeIcon, iconWidth: 'var(--size-icon-20)' },
  { key: 'request', label: '구해요', icon: requestIcon, iconWidth: 'var(--x-nav-request-icon)' },
  { key: 'sell', label: '판매하기', icon: sellIcon, iconWidth: 'var(--size-icon-20)', wide: true },
  { key: 'chat', label: '채팅', icon: chatIcon, iconWidth: 'var(--size-icon-20)' },
  { key: 'my', label: '마이', icon: userIcon, iconWidth: 'var(--size-icon-20)' },
];

type Props = {
  selected: NavKey;
  onSelect: (key: NavKey) => void;
};

/**
 * NavBar Style=Bubble (2219:1313) + NavItem (2218:1204)
 * 라임 Indicator 한 개가 선택 탭 아래로 미끄러집니다 (DESIGN.md: 300ms ease-out, NavItem에 바탕 없음).
 */
export function NavBar({ selected, onSelect }: Props) {
  const itemRefs = useRef<Record<NavKey, HTMLButtonElement | null>>({ home: null, request: null, sell: null, chat: null, my: null });
  const [indicatorX, setIndicatorX] = useState(0);

  useLayoutEffect(() => {
    // 항목 가운데에 64폭 Indicator를 맞춤 (첫 항목 기준 위치에서의 이동 거리)
    const measure = () => {
      const el = itemRefs.current[selected];
      const first = itemRefs.current.home;
      if (!el || !first) return;
      const center = el.offsetLeft + el.offsetWidth / 2;
      const firstCenter = first.offsetLeft + first.offsetWidth / 2;
      setIndicatorX(center - firstCenter);
    };
    measure();
    // 화면 폭이 바뀌면 다시 맞춤
    const bar = itemRefs.current.home?.parentElement;
    const observer = new ResizeObserver(measure);
    if (bar) observer.observe(bar);
    return () => observer.disconnect();
  }, [selected]);

  return (
    <nav className={styles.bar} aria-label="주요 메뉴">
      <span className={styles.indicator} style={{ transform: `translateX(${indicatorX}px)` }} aria-hidden="true" />
      {ITEMS.map((item) => {
        const isSelected = item.key === selected;
        return (
          <button
            key={item.key}
            ref={(el) => {
              itemRefs.current[item.key] = el;
            }}
            type="button"
            className={[styles.item, item.wide ? styles.wide : '', isSelected ? styles.selected : ''].filter(Boolean).join(' ')}
            aria-current={isSelected ? 'page' : undefined}
            onClick={() => onSelect(item.key)}
          >
            <span className={styles.iconRow}>
              <MaskIcon src={item.icon} width={item.iconWidth} height="var(--size-icon-20)" />
            </span>
            <span className="Caption-Regular-Small">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
