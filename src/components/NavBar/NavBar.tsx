import { useLayoutEffect, useRef, useState } from 'react';
import homeIcon from '../../assets/icons/nav-home.svg';
import homeFillIcon from '../../assets/icons/nav-home-fill.svg';
import requestIcon from '../../assets/icons/nav-request.svg';
import requestFillIcon from '../../assets/icons/nav-request-fill.svg';
import sellIcon from '../../assets/icons/nav-sell.svg';
import sellFillIcon from '../../assets/icons/nav-sell-fill.svg';
import chatIcon from '../../assets/icons/nav-chat.svg';
import chatFillIcon from '../../assets/icons/nav-chat-fill.svg';
import userIcon from '../../assets/icons/nav-user.svg';
import userFillIcon from '../../assets/icons/nav-user-fill.svg';
import { MaskIcon } from '../Icon/MaskIcon';
import styles from './NavBar.module.css';

export type NavKey = 'home' | 'request' | 'sell' | 'chat' | 'my';

type Item = {
  key: NavKey;
  label: string;
  icon: string;
  /** 선택됐을 때 채워진 아이콘 (Figma NavBar/Bubble 선택 상태) */
  fillIcon: string;
  /** 판매하기 채움 아이콘은 두 가지 색(진한 상자 + 라임 +)이라 그림 그대로 씁니다 */
  fillIsImage?: boolean;
  iconWidth: string;
  wide?: boolean;
};

const ITEMS: Item[] = [
  { key: 'home', label: '홈', icon: homeIcon, fillIcon: homeFillIcon, iconWidth: 'var(--size-icon-20)' },
  { key: 'request', label: '구해요', icon: requestIcon, fillIcon: requestFillIcon, iconWidth: 'var(--x-nav-request-icon)' },
  { key: 'sell', label: '판매하기', icon: sellIcon, fillIcon: sellFillIcon, fillIsImage: true, iconWidth: 'var(--size-icon-20)', wide: true },
  { key: 'chat', label: '채팅', icon: chatIcon, fillIcon: chatFillIcon, iconWidth: 'var(--size-icon-20)' },
  { key: 'my', label: '마이', icon: userIcon, fillIcon: userFillIcon, iconWidth: 'var(--size-icon-20)' },
];

type Props = {
  selected: NavKey;
  onSelect: (key: NavKey) => void;
};

/**
 * NavBar Style=Bubble (2219:1313) + NavBar/Bubble/구해요 (2629:4509)
 * 라임 Indicator 한 개가 선택 탭 아래로 미끄러지고, 선택 탭 아이콘은 채워진 모양 · 진한 색으로 바뀝니다.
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
              {isSelected && item.fillIsImage ? (
                <img src={item.fillIcon} alt="" className={styles.fillImage} />
              ) : (
                <MaskIcon
                  src={isSelected ? item.fillIcon : item.icon}
                  width={item.iconWidth}
                  height="var(--size-icon-20)"
                  className={[isSelected ? styles.pop : '', item.key === 'request' ? styles.requestIcon : ''].filter(Boolean).join(' ') || undefined}
                />
              )}
            </span>
            <span className="Caption-Regular-Small">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
