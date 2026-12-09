import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router';
import chevronLeft from '../../assets/icons/chevron-left-24.svg';
import searchIcon from '../../assets/icons/search-24.svg';
import { Chip } from '../../components/Chip/Chip';
import { Screen } from '../../layout/Screen';
import styles from './Browse.module.css';

const RECENT = ['공학용 계산기', '아이패드', '실험복', '전공책', '전기포트'];
const POPULAR = ['공학용 계산기', '기숙사 전기포트', '실험복', '토익 교재', '미니 냉장고', '보조배터리', '자전거', 'LED 스탠드'];

/** 검색 (2625:4509): 검색창 · 최근 검색어 · 인기 검색어 */
export function SearchScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('계산기');
  const [recent, setRecent] = useState(RECENT);

  const search = (q: string) => navigate(`/products?q=${encodeURIComponent(q)}`);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) search(query.trim());
  };

  const header = (
    <search className={styles.landmark}>
    <form className={styles.searchBar} onSubmit={onSubmit}>
      <button type="button" className={styles.back} aria-label="뒤로가기" onClick={() => navigate(-1)}>
        <img src={chevronLeft} alt="" className={styles.icon24} />
      </button>
      <label className={styles.searchInput}>
        <img src={searchIcon} alt="" className={styles.icon24} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="검색어를 입력하세요"
          aria-label="검색어"
          className="Body-Medium-Default"
        />
      </label>
    </form>
    </search>
  );

  return (
    <Screen header={header}>
      <div className={styles.searchBody}>
        <section className={styles.recent} aria-labelledby="recent-title">
          <div className={styles.head}>
            <h2 id="recent-title" className="Label-Strong-Default">
              최근 검색어
            </h2>
            {recent.length ? (
              <button type="button" className={`${styles.headSide} Caption-Regular-Default`} onClick={() => setRecent([])}>
                전체 삭제
              </button>
            ) : null}
          </div>
          <div className={styles.chips}>
            {recent.map((r) => (
              <Chip key={r} label={r} selected={false} onClick={() => search(r)} />
            ))}
            {recent.length === 0 ? <p className={`${styles.headSide} Caption-Regular-Default`}>최근 검색어가 없어요</p> : null}
          </div>
        </section>
        <section className={styles.popular} aria-labelledby="popular-title">
          <div className={`${styles.head} ${styles.popularHead}`}>
            <h2 id="popular-title" className="Label-Strong-Default">
              지금 한국대에서 많이 찾아요
            </h2>
            <span className={`${styles.headSide} Caption-Regular-Default`}>오후 3:00 기준</span>
          </div>
          <ol className={styles.rankGrid}>
            {POPULAR.map((p, i) => (
              <li key={p}>
                <button type="button" className={styles.rank} onClick={() => search(p)}>
                  <span className={`${i < 3 ? styles.rankTop : styles.rankNum} Label-Strong-Default`}>{i + 1}</span>
                  <span className="Body-Medium-Default">{p}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Screen>
  );
}
