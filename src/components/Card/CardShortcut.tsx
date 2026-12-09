import { useNavigate } from 'react-router';
import box from '../../assets/images/shortcut-box.png';
import rentalImg from '../../assets/images/shortcut-rental-img.png';
import clock from '../../assets/images/i3d-clock.png';
import styles from './CardShortcut.module.css';

/** Card/Shortcut Type=Combined (2219:1211): 무료나눔 · 대여소 한 장, 유리 바탕 */
export function CardShortcut() {
  const navigate = useNavigate();
  return (
    <nav className={styles.card} aria-label="바로가기">
      <button type="button" className={`${styles.item} ${styles.free}`} aria-label="캠퍼스 무료나눔, 버리기 아까운 물건 나눔">
        <span className={styles.text}>
          <span className={`${styles.title} Label-Strong-Default`}>캠퍼스 무료나눔</span>
          <span className={`${styles.sub} Caption-Medium-Small`}>버리기 아까운 물건 나눔</span>
        </span>
        <span className={styles.boxWrap} aria-hidden="true">
          <img src={box} alt="" className={styles.box} />
        </span>
      </button>
      <span className={styles.divider} aria-hidden="true" />
      <button type="button" className={`${styles.item} ${styles.rental}`} aria-label="캠퍼스 대여소, 사기 아까운 물건 빌리기" onClick={() => navigate('/rental')}>
        <span className={styles.text}>
          <span className={`${styles.title} Label-Strong-Default`}>캠퍼스 대여소</span>
          <span className={`${styles.sub} Caption-Medium-Small`}>사기 아까운 물건 빌리기</span>
        </span>
        {/* Image/Shortcut/Rental (2246:1503): 기울인 물건 + 3D 시계 */}
        <span className={styles.rentalImage} aria-hidden="true">
          <img src={rentalImg} alt="" className={styles.rentalImg} />
          <img src={clock} alt="" className={styles.clock} />
        </span>
      </button>
    </nav>
  );
}
