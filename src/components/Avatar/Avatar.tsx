import user20 from '../../assets/icons/user-20.svg';
import user28 from '../../assets/icons/user-28.svg';
import styles from './Avatar.module.css';

type Props = {
  /** 40 기본, 48 채팅 목록, 56 마이 프로필 */
  size?: 32 | 40 | 48 | 56;
};

/**
 * Avatar Type=Default (2332:1643): 사진 없는 회색 원 + 사람 아이콘
 * 채팅 상대 사진은 출처를 알 수 없어 모두 Default로 둡니다 (사진 결정과 같은 이유).
 */
export function Avatar({ size = 40 }: Props) {
  return (
    <span className={`${styles.avatar} ${styles[`s${size}`]}`} aria-hidden="true">
      <img src={size >= 56 ? user28 : user20} alt="" className={styles.icon} />
    </span>
  );
}
