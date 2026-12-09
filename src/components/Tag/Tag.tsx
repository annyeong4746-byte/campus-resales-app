import informIcon from '../../assets/images/i3d-inform.png';
import styles from './Tag.module.css';

/** Tag/Urgent (2218:1172): 3D 알림 아이콘 + '지금 급구' 빨강 글자 */
export function TagUrgent({ label = '지금 급구' }: { label?: string }) {
  return (
    <span className={styles.urgent}>
      <img src={informIcon} alt="" className={styles.urgentIcon} />
      <span className="Label-Strong-Small">{label}</span>
    </span>
  );
}

/** Tag/Discount (2218:1176): 어두운 바탕 + 라임 글자 (07 보고 C1: Figma 그대로) */
export function TagDiscount({ label }: { label: string }) {
  return <span className={`${styles.discount} Caption-Medium-Small`}>{label}</span>;
}
