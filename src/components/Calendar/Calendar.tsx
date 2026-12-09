import { useState } from 'react';
import nextIcon from '../../assets/icons/month-next-24.svg';
import prevIcon from '../../assets/icons/month-prev-24.svg';
import styles from './Calendar.module.css';

const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

export type Day = { y: number; m: number; d: number };

const key = (v: Day) => v.y * 10000 + v.m * 100 + v.d;

/**
 * Calendar (2356:2026): 월 달력. 지난 날짜 · 다른 달은 고를 수 없음. Today는 테두리, Selected는 진한 원
 * rangeEnd를 주면 기간 고르기(2574:3698): 처음 · 끝은 진한 원, 사이는 회색 띠(Band)
 */
export function Calendar({ value, today, onChange, rangeEnd }: { value: Day; today: Day; onChange: (v: Day) => void; rangeEnd?: Day | null }) {
  const end = rangeEnd && key(rangeEnd) > key(value) ? rangeEnd : null;
  const [view, setView] = useState({ y: value.y, m: value.m });
  const first = new Date(view.y, view.m - 1, 1);
  const start = new Date(first);
  start.setDate(1 - first.getDay());
  const weeks: Day[][] = [];
  for (let w = 0; w < 6; w++) {
    const row: Day[] = [];
    for (let i = 0; i < 7; i++) {
      const dt = new Date(start);
      dt.setDate(start.getDate() + w * 7 + i);
      row.push({ y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() });
    }
    if (w === 5 && row[0].m !== view.m) break;
    weeks.push(row);
  }
  const move = (delta: number) => {
    const dt = new Date(view.y, view.m - 1 + delta, 1);
    setView({ y: dt.getFullYear(), m: dt.getMonth() + 1 });
  };
  const canPrev = view.y * 100 + view.m > today.y * 100 + today.m;

  return (
    <div className={styles.calendar}>
      <div className={styles.monthHeader}>
        <button type="button" className={styles.nav} aria-label="이전 달" onClick={() => move(-1)} disabled={!canPrev}>
          <img src={prevIcon} alt="" />
        </button>
        <p className="Label-Strong-Default" aria-live="polite">
          {view.y}년 {view.m}월
        </p>
        <button type="button" className={styles.nav} aria-label="다음 달" onClick={() => move(1)}>
          <img src={nextIcon} alt="" />
        </button>
      </div>
      <div className={styles.row} aria-hidden="true">
        {WEEK.map((w) => (
          <span key={w} className={`${styles.weekday} Caption-Regular-Default`}>
            {w}
          </span>
        ))}
      </div>
      {weeks.map((row) => (
        <div key={key(row[0])} className={styles.row}>
          {row.map((day, i) => {
            const disabled = day.m !== view.m || key(day) < key(today);
            const k = key(day);
            const selected = k === key(value) || (end !== null && k === key(end));
            const inRange = end !== null && k > key(value) && k < key(end);
            const isToday = key(day) === key(today);
            return (
              <button
                key={key(day)}
                type="button"
                disabled={disabled}
                aria-pressed={selected}
                aria-label={`${day.m}월 ${day.d}일 ${WEEK[i]}요일${isToday ? ', 오늘' : ''}`}
                className={[
                  styles.day,
                  selected ? styles.selected : '',
                  isToday ? styles.today : '',
                  inRange ? styles.inRange : '',
                  end && k === key(value) ? styles.rangeStart : '',
                  end && k === key(end) ? styles.rangeEnd : '',
                  selected || isToday ? 'Label-Strong-Default' : 'Body-Medium-Default',
                ].join(' ')}
                onClick={() => onChange(day)}
              >
                <span className={styles.num}>{day.d}</span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** {12,9} → '12/9 (수)' · '12월 9일 (수)' */
export function dayLabel(v: Day, long = false) {
  const w = WEEK[new Date(v.y, v.m - 1, v.d).getDay()];
  return long ? `${v.m}월 ${v.d}일 (${w})` : `${v.m}/${v.d} (${w})`;
}
