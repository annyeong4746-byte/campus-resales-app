import type { ReactNode } from 'react';
import levelsWhite from '../assets/icons/status-levels-white.svg';
import levelsDark from '../assets/icons/status-levels-dark.svg';
import styles from './PhoneFrame.module.css';

/**
 * 402 × 874 폰 틀 (04 계획 D6)
 * - 폰: 화면 폭에 맞춤 (최대 402), 높이는 화면 높이
 * - PC: 402 × 874 틀을 가운데에, 모서리 44
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page}>
      <div className={styles.phone}>{children}</div>
    </div>
  );
}

/** 상태바 (OS 영역, DESIGN.md 규칙 제외) */
export function StatusBar({ theme, className }: { theme: 'onImage' | 'light'; className?: string }) {
  return (
    <div className={[styles.statusBar, theme === 'light' ? styles.statusLight : styles.statusOnImage, className].filter(Boolean).join(' ')} aria-hidden="true">
      <span className={styles.time}>9:41</span>
      <img src={theme === 'light' ? levelsDark : levelsWhite} alt="" className={styles.levels} />
    </div>
  );
}

/** 홈 바 (OS 영역, 규칙 제외) */
export function HomeIndicator({ theme }: { theme: 'onImage' | 'light' }) {
  return (
    <div className={styles.homeBar} aria-hidden="true">
      <span className={theme === 'light' ? styles.homeBarDark : styles.homeBarGray} />
    </div>
  );
}
