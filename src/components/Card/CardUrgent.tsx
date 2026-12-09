import { Link, useNavigate } from 'react-router';
import dot from '../../assets/icons/dot-3.svg';
import type { UrgentRequest } from '../../data/home';
import { Button } from '../Button/Button';
import { MetaTimeLeft } from '../Meta/Meta';
import { TagUrgent } from '../Tag/Tag';
import styles from './CardUrgent.module.css';

/** Card/Urgent (2219:1202): 급구 요청 카드. Amount Label은 기본 꺼짐 */
export function CardUrgent({ item }: { item: UrgentRequest }) {
  const navigate = useNavigate();
  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <div className={styles.topRow}>
          <div className={styles.author}>
            <TagUrgent />
            <img src={dot} alt="" className={styles.dot} />
            <span className="Body-Medium-Small">{item.author}</span>
          </div>
          <MetaTimeLeft label={item.timeLeft} />
        </div>
        <h3 className={`${styles.title} Body-Strong-Large`}>
          <Link to={`/urgent/${item.id}`} className={styles.cardLink}>
            {item.title}
          </Link>
        </h3>
      </div>
      <div className={styles.bottomRow}>
        <p className={`${styles.amount} Price-Strong-Large`}>{item.amount}</p>
        {/* Figma: Button Main Action · Medium · Default (네이비) */}
        <Button variant="main" size="medium" label="빌려주기" aria-label={`빌려주기: ${item.title}`} className={styles.lend} onClick={() => navigate(`/urgent/${item.id}?sheet=lend`)} />
      </div>
    </article>
  );
}
