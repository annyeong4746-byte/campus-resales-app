import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from 'react';
import { useLocation, useNavigate } from 'react-router';
import campusBg from '../../assets/images/campus-bg.png';
import { CardProductLarge, CardProductSmall } from '../../components/Card/CardProduct';
import { CardShortcut } from '../../components/Card/CardShortcut';
import { CardUrgent } from '../../components/Card/CardUrgent';
import { Header } from '../../components/Header/Header';
import { NavBar, type NavKey } from '../../components/NavBar/NavBar';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { TabsCategory } from '../../components/Tabs/TabsCategory';
import { bargains, categories, recommended, urgentRequests } from '../../data/home';
import { HomeIndicator, StatusBar } from '../../layout/PhoneFrame';
import styles from './HomeScreen.module.css';

export const HOME_PATH = '/';
export const HOME_EXPANDED_PATH = '/home/expanded';

/** 시트를 위로 이만큼 끌면 펼침 (07 보고 A7) */
const DRAG_THRESHOLD = 40;

/**
 * 홈 (2241:1248) + 홈 · 펼침 (2639:5731)
 * 두 화면은 같은 컴포넌트이고, 주소에 따라 흰 시트가 위로 올라갑니다 (350ms ease-out).
 */
export function HomeScreen() {
  const location = useLocation();
  const navigate = useNavigate();
  const expanded = location.pathname === HOME_EXPANDED_PATH;

  const [tab, setTab] = useState(0);
  const [nav, setNav] = useState<NavKey>('home');
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragStartY = useRef<number | null>(null);

  // 접을 때 목록을 맨 위로
  useEffect(() => {
    if (!expanded && scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [expanded]);

  const expand = () => {
    if (!expanded) navigate(HOME_EXPANDED_PATH);
  };

  // Figma: Tabs/Category 클릭 → 홈 · 펼침
  const onSelectTab = (i: number) => {
    setTab(i);
    expand();
  };

  // Figma: 시트 드래그 → 홈 · 펼침
  const onPointerDown = (e: ReactPointerEvent) => {
    if (!expanded) dragStartY.current = e.clientY;
  };
  const onPointerMove = (e: ReactPointerEvent) => {
    if (dragStartY.current === null) return;
    if (dragStartY.current - e.clientY > DRAG_THRESHOLD) {
      dragStartY.current = null;
      expand();
    }
  };
  const onPointerEnd = () => {
    dragStartY.current = null;
  };
  // PC 마우스 휠로 아래로 내리면 펼침
  const onWheel = (e: ReactWheelEvent) => {
    if (!expanded && e.deltaY > 0) expand();
  };

  const onSelectNav = (key: NavKey) => {
    setNav(key);
    // 1차 범위: 홈만 있음. 다른 탭은 Indicator만 움직임 (07 보고 A8)
    if (key === 'home' && expanded) navigate(HOME_PATH);
  };

  return (
    <div className={`${styles.screen} ${expanded ? styles.expanded : ''}`}>
      {/* 사진 위 영역 (홈) */}
      <div className={styles.hero} inert={expanded}>
        <img src={campusBg} alt="" className={styles.bg} />
        <div className={styles.scrim} />
        <StatusBar theme="onImage" className={styles.statusBar} />
        <Header theme="onImage" className={styles.header} />
        <section className={styles.urgentRow} aria-label="지금 급구">
          {urgentRequests.map((item) => (
            <CardUrgent key={item.id} item={item} />
          ))}
        </section>
        <div className={styles.shortcut}>
          <CardShortcut />
        </div>
      </div>

      {/* 펼침 상단 (흰 상태바 + 뒤로가기 헤더) */}
      <div className={styles.expandedTop} inert={!expanded}>
        <StatusBar theme="light" />
        <Header theme="light" onBack={() => navigate(HOME_PATH)} />
      </div>

      {/* 흰 시트: 카테고리 탭 + 매물 목록 */}
      <div
        className={styles.sheet}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onWheel={onWheel}
      >
        <TabsCategory items={categories} selected={tab} onSelect={onSelectTab} className={styles.tabs} />
        <div ref={scrollRef} className={styles.list}>
          <section className={styles.bargains} aria-labelledby="sec-bargains">
            <SectionHeader id="sec-bargains" title="오늘의 알뜰 매물" />
            <div className={styles.smallRow}>
              {bargains.map((item) => (
                <CardProductSmall key={item.id} item={item} />
              ))}
            </div>
          </section>
          <section className={styles.recommended} aria-labelledby="sec-recommended">
            <SectionHeader id="sec-recommended" title="상태 좋은 추천 매물" />
            <div className={styles.grid}>
              {recommended.map((item) => (
                <CardProductLarge key={item.id} item={item} />
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className={styles.bottomFade} aria-hidden="true" />
      <div className={styles.navbar}>
        <NavBar selected={nav} onSelect={onSelectNav} />
      </div>
      <HomeIndicator theme={expanded ? 'light' : 'onImage'} />
    </div>
  );
}
