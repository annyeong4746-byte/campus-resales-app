import { useState } from 'react';
import { useSearchParams } from 'react-router';
import chevron14 from '../../assets/icons/chevron-right-14.svg';
import { CardProductLarge } from '../../components/Card/CardProduct';
import { SubHeader } from '../../components/Header/SubHeader';
import { TabsCategory } from '../../components/Tabs/TabsCategory';
import { allProducts, categories } from '../../data/home';
import { Screen } from '../../layout/Screen';
import styles from './Browse.module.css';

/** 상품 목록 (공용) (2625:4697): 카테고리 탭 · 정렬 · 2열 카드. 검색 결과에도 씁니다 */
export function ProductListScreen() {
  const [params] = useSearchParams();
  const q = params.get('q') ?? '';
  const [tab, setTab] = useState(0);

  const words = q.replace(/\s+/g, '');
  const list = allProducts.filter((p) => {
    const inTab = tab === 0 || p.category === categories[tab];
    const inSearch = !words || p.title.replace(/\s+/g, '').includes(words) || words.includes(p.keyword);
    return inTab && inSearch;
  });

  return (
    <Screen header={<SubHeader title={q ? `'${q}' 검색 결과` : '오늘의 알뜰 매물'} />}>
      <div className={styles.listBody}>
        <TabsCategory items={categories} selected={tab} onSelect={setTab} />
        <div className={styles.sortRow}>
          <span className={`${styles.sort} Caption-Medium-Small`}>
            할인율 높은순
            <img src={chevron14} alt="" className={styles.sortIcon} />
          </span>
        </div>
        <div className={styles.grid}>
          {list.map((item) => (
            <CardProductLarge key={item.id} item={item} />
          ))}
        </div>
        {list.length === 0 ? <p className={`${styles.empty} Body-Medium-Default`}>찾는 매물이 아직 없어요</p> : null}
      </div>
    </Screen>
  );
}
