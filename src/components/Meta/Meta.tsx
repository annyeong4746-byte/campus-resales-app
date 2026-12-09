import timeIcon from '../../assets/icons/time-left.svg';
import heartSmall from '../../assets/icons/heart-small.svg';
import chatSmall from '../../assets/icons/chat-small.svg';
import styles from './Meta.module.css';

/** Meta/TimeLeft (2218:1185) */
export function MetaTimeLeft({ label }: { label: string }) {
  return (
    <span className={`${styles.meta} ${styles.secondary} Body-Medium-Small`}>
      <img src={timeIcon} alt="" className={styles.timeIcon} />
      {label}
    </span>
  );
}

/** Meta/Count (2218:1190): 찜 · 채팅 수 */
export function MetaCount({ kind, count }: { kind: 'like' | 'chat'; count: number }) {
  return (
    <span className={`${styles.meta} ${styles.tertiary} Caption-Regular-Default`}>
      <img src={kind === 'like' ? heartSmall : chatSmall} alt="" className={styles.countIcon} />
      <span className="visually-hidden">{kind === 'like' ? '찜' : '채팅'}</span>
      {count}
    </span>
  );
}
