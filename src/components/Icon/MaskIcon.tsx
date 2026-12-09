import type { CSSProperties } from 'react';
import styles from './MaskIcon.module.css';

type Props = {
  src: string;
  /** CSS 크기 변수 이름 그대로, 예: 'var(--size-icon-20)' */
  width: string;
  height?: string;
  className?: string;
};

/**
 * 한 가지 색 아이콘을 글자색(currentColor)으로 칠합니다.
 * 선택 · 비선택처럼 색만 바뀌는 아이콘(하단바 등)에 씁니다. 장식용이라 항상 aria-hidden.
 */
export function MaskIcon({ src, width, height = width, className }: Props) {
  const style: CSSProperties = {
    width,
    height,
    maskImage: `url("${src}")`,
    WebkitMaskImage: `url("${src}")`,
  };
  return <span aria-hidden="true" className={[styles.icon, className].filter(Boolean).join(' ')} style={style} />;
}
