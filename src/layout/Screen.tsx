import type { ReactNode } from 'react';
import { HomeIndicator, StatusBar } from './PhoneFrame';
import styles from './Screen.module.css';

type Props = {
  /** 상태바 아래 고정 머리 (Header Main 또는 SubHeader) */
  header?: ReactNode;
  /** 화면 아래 고정 영역 (다음 · 결제하기 같은 큰 버튼, 채팅 입력창) */
  footer?: ReactNode;
  /** 아래 하단바가 떠 있는 탭 화면: 목록 아래 여백을 하단바만큼 둡니다 */
  withNav?: boolean;
  /** 바텀시트 · 다이얼로그 · 떠 있는 버튼 */
  overlay?: ReactNode;
  /** 본문 바탕 (기본 흰색) */
  tone?: 'white' | 'gray';
  bodyClassName?: string;
  children: ReactNode;
};

/**
 * 흰 화면 공통 틀: 상태바(54) · 머리 · 스크롤 본문 · 아래 고정 영역 · 홈 바(24)
 * 모든 서브 화면이 같은 틀을 써서 위아래 위치가 Figma와 같습니다.
 */
export function Screen({ header, footer, withNav, overlay, tone = 'white', bodyClassName, children }: Props) {
  return (
    <div className={`${styles.screen} ${tone === 'gray' ? styles.gray : ''}`}>
      <StatusBar theme="light" className={tone === 'gray' ? styles.clearBg : undefined} />
      {header}
      <main className={[styles.body, withNav ? styles.withNav : '', footer ? '' : styles.noFooter, bodyClassName].filter(Boolean).join(' ')}>
        {children}
      </main>
      {footer ? <div className={styles.footer}>{footer}</div> : null}
      {overlay}
      <div className={styles.homeBarBg} aria-hidden="true" />
      <HomeIndicator theme="light" />
    </div>
  );
}

/** 아래 고정 영역 안의 큰 버튼 줄 (위 구분선 + 좌우 16) */
export function FooterBar({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={[styles.footerBar, className].filter(Boolean).join(' ')}>{children}</div>;
}
