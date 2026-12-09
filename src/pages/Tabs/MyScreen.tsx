import { Fragment } from 'react';
import { useNavigate } from 'react-router';
import chevron24 from '../../assets/icons/chevron-right-24.svg';
import { Avatar } from '../../components/Avatar/Avatar';
import { Header } from '../../components/Header/Header';
import { myMenus, myStats } from '../../data/lists';
import { Screen } from '../../layout/Screen';
import styles from './Tabs.module.css';

/** 마이 (2625:4308): 프로필 · 거래 요약 · 메뉴 */
export function MyScreen() {
  const navigate = useNavigate();
  return (
    <Screen header={<Header theme="light" />} withNav>
      <div className={styles.myBody}>
        <h1 className={`${styles.myTitle} Heading-Page-Default`}>마이</h1>
        <button type="button" className={styles.profile} onClick={() => navigate('/verify')}>
          <Avatar size={56} />
          <span className={styles.profileInfo}>
            <span className="Body-Strong-Large">홍길동</span>
            <span className={`${styles.profileSub} Caption-Regular-Default`}>한국대 인증 · 거래 8회 · 후기 5개</span>
          </span>
          <img src={chevron24} alt="" className={styles.chevron24} />
        </button>
        <dl className={styles.stats}>
          {myStats.map((s, i) => (
            <Fragment key={s.label}>
              {i > 0 ? <span className={styles.statDivider} aria-hidden="true" /> : null}
              <div className={styles.stat}>
                <dd className="Body-Strong-Large">{s.value}</dd>
                <dt className={`${styles.statLabel} Caption-Regular-Default`}>{s.label}</dt>
              </div>
            </Fragment>
          ))}
        </dl>
        {myMenus.map((group, i) => (
          <Fragment key={group.title}>
            {i > 0 ? <div className={styles.gap} aria-hidden="true" /> : null}
            <section className={styles.menuGroup} aria-labelledby={`my-${i}`}>
              <h2 id={`my-${i}`} className={`${styles.groupTitle} Caption-Regular-Default`}>
                {group.title}
              </h2>
              {group.items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={`${styles.menuItem} Body-Medium-Default`}
                  onClick={() => item.to && navigate(item.to)}
                >
                  <span className={styles.menuLabel}>{item.label}</span>
                  <img src={chevron24} alt="" className={styles.chevron24} />
                </button>
              ))}
            </section>
          </Fragment>
        ))}
      </div>
    </Screen>
  );
}
