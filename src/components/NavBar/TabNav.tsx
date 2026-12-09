import { useLocation, useNavigate } from 'react-router';
import { NavBar, type NavKey } from './NavBar';
import styles from './TabNav.module.css';

/** 하단바 항목 → 주소 */
export const TAB_PATHS: Record<NavKey, string> = {
  home: '/',
  request: '/request',
  sell: '/sell',
  chat: '/chat',
  my: '/my',
};

/** 하단바가 보이는 주소 → 선택 항목 */
const TAB_OF_PATH: Record<string, NavKey> = {
  '/': 'home',
  '/home/expanded': 'home',
  '/request': 'request',
  '/chat': 'chat',
  '/my': 'my',
};

/**
 * 탭 화면 공통 하단바. 화면이 바뀌어도 하단바는 그대로 있어
 * 라임 Indicator가 새 탭으로 미끄러집니다 (DESIGN.md 300ms ease-out).
 */
export function TabNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const selected = TAB_OF_PATH[location.pathname];
  if (!selected) return null;

  const onSelect = (key: NavKey) => {
    const path = TAB_PATHS[key];
    if (path !== location.pathname) navigate(path);
  };

  return (
    <div className={styles.dock}>
      <NavBar selected={selected} onSelect={onSelect} />
    </div>
  );
}
