import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import chevron14 from '../../assets/icons/chevron-right-14.svg';
import pencil from '../../assets/icons/pencil-18.svg';
import { Button } from '../../components/Button/Button';
import { ChipGroup } from '../../components/Chip/Chip';
import { Header } from '../../components/Header/Header';
import { Toast } from '../../components/Overlay/Overlay';
import { TagUrgent } from '../../components/Tag/Tag';
import { requests, type RequestItem } from '../../data/lists';
import { Screen } from '../../layout/Screen';
import styles from './Tabs.module.css';

const FILTERS = ['전체', '빌려요', '사요'] as const;

/** 구해요 (2624:3998): 요청 목록 + 전체·빌려요·사요 필터 + 급구만 */
export function RequestScreen() {
  const [filter, setFilter] = useState(0);
  const [urgentOnly, setUrgentOnly] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const list = requests.filter((r) => (filter === 0 || r.type === FILTERS[filter]) && (!urgentOnly || r.urgent));

  const fab = (
    <button type="button" className={`${styles.fab} Label-Strong-Default`} onClick={() => setToast('요청 글쓰기는 준비 중이에요')}>
      <img src={pencil} alt="" className={styles.fabIcon} />
      글쓰기
    </button>
  );

  return (
    <Screen header={<Header theme="light" />} withNav overlay={<>{fab}{toast ? <Toast message={toast} onDone={() => setToast(null)} /> : null}</>}>
      <div className={styles.top}>
        <h1 className={`${styles.title} Heading-Page-Default`}>구해요</h1>
        <ChipGroup items={FILTERS} selected={filter} onSelect={setFilter} label="요청 종류" className={styles.filter} />
        <div className={`${styles.meta} Caption-Regular-Default`}>
          <span>요청 {list.length}개</span>
          <div className={styles.options}>
            <label className={`${styles.toggle} Caption-Medium-Small`}>
              <input type="checkbox" checked={urgentOnly} onChange={(e) => setUrgentOnly(e.target.checked)} />
              급구만
            </label>
            <span className={styles.divider} aria-hidden="true" />
            <span className={`${styles.sort} Caption-Medium-Small`}>
              마감 임박순
              <img src={chevron14} alt="" className={styles.sortIcon} />
            </span>
          </div>
        </div>
      </div>
      <ul className={styles.requestList}>
        {list.map((r) => (
          <RequestRow key={r.id} item={r} />
        ))}
        {list.length === 0 ? <li className={`${styles.empty} Body-Medium-Default`}>조건에 맞는 요청이 없어요</li> : null}
      </ul>
    </Screen>
  );
}

function RequestRow({ item }: { item: RequestItem }) {
  const navigate = useNavigate();
  const action = item.type === '빌려요' ? '빌려주기' : '팔기';
  return (
    <li className={styles.row}>
      <div className={styles.rowTop}>
        <span className={`${styles.typeTag} Caption-Medium-Small`}>{item.type}</span>
        {item.urgent ? <TagUrgent /> : null}
        <span className="Caption-Regular-Default">{item.meta}</span>
      </div>
      {/* 제목 링크가 줄 전체를 덮어 어디를 눌러도 상세로 (버튼은 위에 떠 있음) */}
      <Link to={`/urgent/${item.id}`} className={`${styles.rowTitle} Body-Strong-Large`}>
        {item.title}
      </Link>
      <div className={styles.rowBottom}>
        <p className={styles.price}>
          <span className="Price-Strong-Default">{item.price}</span>
          {item.deadline ? (
            <span className={`${item.urgent ? styles.deadlineUrgent : styles.deadline} Caption-Regular-Default`}>· {item.deadline}</span>
          ) : null}
        </p>
        <Button
          variant={item.urgent ? 'main' : 'outlined'}
          label={action}
          showIcon={false}
          aria-label={`${item.title} ${action}`}
          className={[styles.rowButton, item.urgent ? '' : styles.rowButtonOutlined].filter(Boolean).join(' ')}
          onClick={() => {
            navigate(item.type === '빌려요' ? `/urgent/${item.id}?sheet=lend` : `/urgent/${item.id}`);
          }}
        />
      </div>
    </li>
  );
}
