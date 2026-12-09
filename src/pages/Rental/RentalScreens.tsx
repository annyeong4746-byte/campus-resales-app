import { useState } from 'react';
import { useNavigate } from 'react-router';
import shield18 from '../../assets/icons/shield-18.svg';
import calculator from '../../assets/images/rental-calculator.png';
import labcoat from '../../assets/images/rental-labcoat.png';
import stand from '../../assets/images/rental-stand.png';
import tablet from '../../assets/images/rental-tablet.png';
import { Button } from '../../components/Button/Button';
import { Calendar, type Day } from '../../components/Calendar/Calendar';
import { ChipGroup } from '../../components/Chip/Chip';
import { SubHeader } from '../../components/Header/SubHeader';
import { Divider, InfoList, InfoRow, Notice, ProductRow, SuccessMark } from '../../components/Info/Info';
import { useFlow, won } from '../../data/flows';
import { FooterBar, Screen } from '../../layout/Screen';
import buy from '../Deal/Buy.module.css';
import chat from '../Deal/Chat.module.css';
import styles from './Rental.module.css';

type RentalItem = { id: string; title: string; image: string; perDay: number; left: number; category: string };

/** 대여소 · 물품 목록 (2573:3844) 글 그대로 */
const ITEMS: RentalItem[] = [
  { id: 'labcoat', title: '실험복 (M)', image: labcoat, perDay: 1000, left: 3, category: '실험 · 실습' },
  { id: 'calculator', title: '공학용 계산기', image: calculator, perDay: 1000, left: 5, category: '전자기기' },
  { id: 'stand', title: '스탠드 조명', image: stand, perDay: 500, left: 2, category: '생활' },
  { id: 'tablet', title: '태블릿 (필기용)', image: tablet, perDay: 3000, left: 0, category: '전자기기' },
];
const FILTERS = ['전체', '실험 · 실습', '전자기기', '생활'];
const DEPOSIT = 10000;
const MAX_DAYS = 7;
/** 시안의 '오늘' (12월 7일 월요일). 채팅 약속 달력과 같은 기준 */
const TODAY: Day = { y: 2026, m: 12, d: 7 };

const toDate = (v: Day) => new Date(v.y, v.m - 1, v.d);
const daysBetween = (a: Day, b: Day) => Math.round((toDate(b).getTime() - toDate(a).getTime()) / 86400000);
const findItem = (id: string) => ITEMS.find((i) => i.id === id) ?? ITEMS[0];

function periodText(start: Day, end: Day | null) {
  if (!end) return `${start.m}월 ${start.d}일`;
  return start.m === end.m ? `${start.m}월 ${start.d}일 ~ ${end.d}일` : `${start.m}월 ${start.d}일 ~ ${end.m}월 ${end.d}일`;
}

/** 캠퍼스 대여소 · 물품 목록 (2573:3844) */
export function RentalListScreen() {
  const navigate = useNavigate();
  const { setRental } = useFlow();
  const [filter, setFilter] = useState(0);
  const shown = filter === 0 ? ITEMS : ITEMS.filter((i) => i.category === FILTERS[filter]);

  return (
    <Screen header={<SubHeader title="캠퍼스 대여소" />}>
      <div className={styles.listBody}>
        <Notice icon>학생회가 빌려주는 물건이에요. 학생증만 있으면 누구나 빌릴 수 있어요.</Notice>
        <ChipGroup items={FILTERS} selected={filter} onSelect={setFilter} label="물품 종류" className={styles.filters} />
        <ul className={styles.grid}>
          {shown.map((item) => {
            const out = item.left === 0;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={styles.card}
                  disabled={out}
                  onClick={() => {
                    setRental({ itemId: item.id });
                    navigate('/rental/period');
                  }}
                >
                  <img src={item.image} alt="" className={`${styles.cardImage} ${out ? styles.out : ''}`} />
                  <span className={`${styles.cardTitle} Body-Medium-Default`}>{item.title}</span>
                  <span className="Price-Strong-Large">하루 {won(item.perDay)}</span>
                  <span className={`${styles.secondary} Body-Medium-Small`}>{out ? '모두 대여 중' : `남은 수량 ${item.left}개`}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </Screen>
  );
}

/** 대여소 · 기간 선택 (2574:3698) */
export function RentalPeriodScreen() {
  const navigate = useNavigate();
  const { rental, setRental } = useFlow();
  const item = findItem(rental.itemId);
  const days = rental.end ? daysBetween(rental.start, rental.end) + 1 : 1;
  const fee = item.perDay * days;
  const total = fee + DEPOSIT;

  const pick = (day: Day) => {
    const diff = daysBetween(rental.start, day);
    // 시작일만 고른 상태에서 뒤 날짜(7일 안)를 누르면 끝날, 아니면 새 시작일
    if (!rental.end && diff > 0 && diff < MAX_DAYS) setRental({ end: day });
    else setRental({ start: day, end: null });
  };

  return (
    <Screen
      header={
        <>
          <SubHeader title="대여 신청" />
          <div className={styles.itemRow}>
            <ProductRow image={item.image} title={item.title} price={`하루 ${won(item.perDay)}`} />
          </div>
        </>
      }
      footer={
        <FooterBar>
          <Button variant="alternative" size="large" label={`${won(total)} 대여 신청하기`} showIcon={false} onClick={() => navigate('/rental/done')} />
        </FooterBar>
      }
    >
      <div className={styles.periodBody}>
        <div className={styles.labelRow}>
          <h2 className="Body-Strong-Large">대여 기간</h2>
          <p className={`${styles.tertiary} Caption-Regular-Default`}>최대 {MAX_DAYS}일</p>
        </div>
        <Calendar value={rental.start} rangeEnd={rental.end} today={TODAY} onChange={pick} />
        <div className={styles.summary}>
          <InfoList>
            <InfoRow label="대여 기간" tone="secondary">
              <span className={chat.leftValue}>
                {periodText(rental.start, rental.end)} ({days}일)
              </span>
            </InfoRow>
            <InfoRow label="대여료" tone="secondary">
              <span className={chat.leftValue}>{won(fee)}</span>
            </InfoRow>
            <InfoRow label="보증금" tone="secondary">
              <span className={chat.leftValue}>{won(DEPOSIT)} (반납 시 환불)</span>
            </InfoRow>
          </InfoList>
          <div className={styles.total}>
            <span className="Label-Strong-Default">결제할 금액</span>
            <span className="Price-Strong-XLarge">{won(total)}</span>
          </div>
        </div>
      </div>
    </Screen>
  );
}

/** 대여소 · 신청 완료 (2574:3908) */
export function RentalDoneScreen() {
  const navigate = useNavigate();
  const { rental } = useFlow();
  const item = findItem(rental.itemId);
  const end = rental.end ?? rental.start;
  const days = daysBetween(rental.start, end) + 1;
  const total = item.perDay * days + DEPOSIT;

  return (
    <Screen
      tone="gray"
      header={<SubHeader title="신청 완료" noBack />}
      footer={
        <FooterBar>
          <Button variant="outlined" size="large" label="대여소로 가기" showIcon={false} onClick={() => navigate('/rental', { replace: true })} />
          <Button variant="main" size="large" label="대여 내역 보기" showIcon={false} onClick={() => navigate('/my')} />
        </FooterBar>
      }
    >
      <div className={styles.doneBody}>
        <span className={buy.glow}>
          <SuccessMark />
        </span>
        <div className={styles.message}>
          <h2 className="Heading-Page-Default">대여 신청이 완료됐어요</h2>
          <p className={`${styles.secondary} Body-Medium-Default`}>
            {rental.start.m}월 {rental.start.d}일에 학생회실에서
            <br />
            학생증을 보여주고 받아 가세요.
          </p>
        </div>
        <section className={`${buy.receipt} ${styles.receiptCard}`} aria-label="신청 내역">
          <div className={buy.receiptHead}>
            <div className={buy.receiptTitle}>
              <p className={`${styles.tertiary} Caption-Regular-Default`}>빌린 물건</p>
              <p className="Heading-Section-Default">{item.title}</p>
            </div>
            <img src={item.image} alt="" className={buy.receiptThumb} />
          </div>
          <Divider className={buy.strongLine} />
          <InfoList className={buy.receiptRows}>
            <InfoRow label="받는 곳" tone="secondary">
              학생회관 2층 학생회실
            </InfoRow>
            <InfoRow label="대여 기간" tone="secondary">
              {periodText(rental.start, rental.end)}
            </InfoRow>
            <InfoRow label="반납 기한" tone="secondary">
              {end.m}월 {end.d}일 오후 6:00
            </InfoRow>
          </InfoList>
          <Divider className={buy.strongLine} />
          <div className={buy.receiptTotal}>
            <span className="Body-Strong-Large">결제 금액</span>
            <span className="Price-Strong-XLarge">{won(total)}</span>
          </div>
          <p className={`${buy.safety} Caption-Regular-Default`}>
            <img src={shield18} alt="" className={buy.shield} />
            보증금 {won(DEPOSIT)}은 반납하면 돌려드려요
          </p>
        </section>
      </div>
    </Screen>
  );
}
