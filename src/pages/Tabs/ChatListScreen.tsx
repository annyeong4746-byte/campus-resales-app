import { useState } from 'react';
import { Link } from 'react-router';
import { Avatar } from '../../components/Avatar/Avatar';
import { ChipGroup } from '../../components/Chip/Chip';
import { Header } from '../../components/Header/Header';
import { chats } from '../../data/lists';
import { Screen } from '../../layout/Screen';
import styles from './Tabs.module.css';

const FILTERS = ['전체', '구매', '판매', '대여'] as const;

/** 채팅 목록 (2625:4142) */
export function ChatListScreen() {
  const [filter, setFilter] = useState(0);
  const list = chats.filter((c) => filter === 0 || c.kind === FILTERS[filter]);

  return (
    <Screen header={<Header theme="light" />} withNav>
      <div className={styles.top}>
        <h1 className={`${styles.title} Heading-Page-Default`}>채팅</h1>
        <ChipGroup items={FILTERS} selected={filter} onSelect={setFilter} label="채팅 종류" className={styles.filter} />
        <ul>
          {list.map((c) => (
            <li key={c.id}>
              <Link to={c.to} className={styles.chatItem}>
                <Avatar size={48} />
                <span className={styles.chatContent}>
                  <span className={styles.chatTop}>
                    <span className="Label-Strong-Default">{c.name}</span>
                    <span className={`${styles.chatTime} Caption-Regular-Default`}>{c.time}</span>
                  </span>
                  <span className={`${styles.chatLast} ${c.unread ? styles.chatLastUnread : ''} Body-Medium-Small`}>{c.last}</span>
                </span>
                {c.unread ? (
                  <span className={`${styles.badge} Caption-Badge-Tiny`} aria-label={`안 읽은 메시지 ${c.unread}개`}>
                    {c.unread}
                  </span>
                ) : null}
                <img src={c.thumb} alt={c.thumbAlt} className={styles.thumb} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}
