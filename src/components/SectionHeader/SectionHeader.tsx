import arrow from '../../assets/icons/section-arrow.svg';
import styles from './SectionHeader.module.css';

/** SectionHeader (2219:1218): 섹션 제목 + 오른쪽 화살표(더보기) */
export function SectionHeader({ title, id }: { title: string; id?: string }) {
  return (
    <div className={styles.header}>
      <h2 id={id} className={`${styles.title} Heading-Section-Default`}>
        {title}
      </h2>
      <button type="button" className={styles.more} aria-label={`${title} 더보기`}>
        <img src={arrow} alt="" className={styles.arrow} />
      </button>
    </div>
  );
}
