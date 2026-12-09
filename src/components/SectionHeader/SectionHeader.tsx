import { Link } from 'react-router';
import arrow from '../../assets/icons/section-arrow.svg';
import styles from './SectionHeader.module.css';

/** SectionHeader (2219:1218): 섹션 제목 + 오른쪽 화살표(더보기). to가 없으면 화살표 없이 제목만 */
export function SectionHeader({ title, id, to }: { title: string; id?: string; to?: string }) {
  return (
    <div className={styles.header}>
      <h2 id={id} className={`${styles.title} Heading-Section-Default`}>
        {title}
      </h2>
      {to ? (
        <Link to={to} className={styles.more} aria-label={`${title} 더보기`}>
          <img src={arrow} alt="" className={styles.arrow} />
        </Link>
      ) : null}
    </div>
  );
}
