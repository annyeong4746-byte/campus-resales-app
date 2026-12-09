import styles from './IconButton.module.css';

type Props = {
  icon: string;
  label: string;
  badge?: number;
  onClick?: () => void;
};

/** IconButton (2218:1194): 44×44 터치 영역 + 24 아이콘, 선택적으로 Badge/Notification */
export function IconButton({ icon, label, badge, onClick }: Props) {
  return (
    <button type="button" className={styles.button} aria-label={badge ? `${label}, 새 소식 ${badge}개` : label} onClick={onClick}>
      <img src={icon} alt="" className={styles.icon} />
      {badge ? (
        <span className={`${styles.badge} Caption-Badge-Tiny`} aria-hidden="true">
          {badge}
        </span>
      ) : null}
    </button>
  );
}
