import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router';
import alert20 from '../../assets/icons/alert-20.svg';
import chevron16 from '../../assets/icons/chevron-right-16.svg';
import heart24 from '../../assets/icons/heart-24.svg';
import heartFill from '../../assets/icons/heart-fill-22.svg';
import more24 from '../../assets/icons/more-24.svg';
import { Avatar } from '../../components/Avatar/Avatar';
import { Button } from '../../components/Button/Button';
import { AppointmentBanner, AppointmentCard, ChatBubble, DateDivider, DepositBanner, MessageInput } from '../../components/Chat/Chat';
import { DepositChipGroup } from '../../components/Chip/Chip';
import { HeaderAction, SubHeader } from '../../components/Header/SubHeader';
import { Divider, InfoList, InfoRow, ProductRow, StatusTag, SuccessMark, SummaryCard } from '../../components/Info/Info';
import { MetaTimeLeft } from '../../components/Meta/Meta';
import { BottomSheet, Toast } from '../../components/Overlay/Overlay';
import { TagUrgent } from '../../components/Tag/Tag';
import { DEPOSITS, useFlow, won } from '../../data/flows';
import { FooterBar, Screen } from '../../layout/Screen';
import chat from '../Deal/Chat.module.css';
import { HOME_PATH } from '../Home/HomeScreen';
import styles from './Urgent.module.css';

type UrgentDetail = {
  id: string;
  author: string;
  /** 급구면 '지금 급구' 태그 + 머리글 '급구 요청', 아니면 머리글 '구해요' */
  urgent: boolean;
  timeLeft: string;
  title: string[];
  chatTitle: string;
  meta: string;
  description: string[];
  time: string;
  from: string;
  until: string;
  place: string;
  item: string;
  amount: string;
  /** 채팅에서 부르는 물건 이름 · 반납까지 남은 시간 */
  short: string;
  dueLeft: string;
};

/** u1은 Figma 급구 요청 상세(2565:3301) 글 그대로. u2는 홈 카드 글로 채운 예시 */
const DETAILS: UrgentDetail[] = [
  {
    id: 'u1',
    author: '체육대생',
    urgent: true,
    timeLeft: '1시간 56분 남음',
    title: ['C타입 충전기 오늘 하루만', '빌려주실 분! 급해요ㅠㅠ'],
    chatTitle: 'C타입 충전기 빌려주실 분!',
    meta: '12월 8일 (화) 오후 1:30 · 조회 24',
    description: ['노트북 충전기를 기숙사에 두고 왔어요 ㅠㅠ', '오늘 6시까지만 빌려주시면 학생회관 앞에서', '바로 돌려드릴게요!'],
    time: '오늘 오후 2:00 ~ 6:00',
    from: '오늘 오후 2:00',
    until: '오늘 오후 6:00',
    place: '학생회관 앞',
    item: 'C타입 노트북 충전기 (65W)',
    amount: '5,000원',
    short: '충전기',
    dueLeft: '3시간 55분',
  },
  {
    id: 'u2',
    author: '미술대생',
    urgent: true,
    timeLeft: '1시간 48분 남음',
    title: ['3시 발표인데 맥북 HDMI', '젠더 급하게 빌려주실 분!'],
    chatTitle: 'HDMI 젠더 빌려주실 분!',
    meta: '12월 8일 (화) 오후 2:10 · 조회 11',
    description: ['발표 자료는 다 만들었는데 젠더가 없어요 ㅠㅠ', '발표 끝나면 바로 예술관 앞에서 돌려드릴게요!'],
    time: '오늘 오후 2:30 ~ 4:00',
    from: '오늘 오후 2:30',
    until: '오늘 오후 4:00',
    place: '예술관 앞',
    item: 'USB-C to HDMI 젠더',
    amount: '10,000원',
    short: '젠더',
    dueLeft: '1시간 25분',
  },
  /** u3: 채팅 목록 '화학과 23'(실험복 대여)에서 여는 예시. 기존 대여 채팅 · 정산 화면을 그대로 씀 */
  {
    id: 'u3',
    author: '화학과 23',
    urgent: true,
    timeLeft: '마감',
    title: ['내일 오전 실험 수업에 입을', '실험복 빌려주실 분!'],
    chatTitle: '화학과 실험복 L사이즈',
    meta: '12월 7일 (월) 오후 12:40 · 조회 18',
    description: ['실험복을 집에 두고 왔어요 ㅠㅠ', '내일 오전 실험 끝나면 바로 과학관 앞에서', '돌려드릴게요!'],
    time: '오늘 오후 1:00 ~ 내일 오전 11:00',
    from: '오늘 오후 1:00',
    until: '내일 오전 11:00',
    place: '과학관 앞',
    item: '화학과 실험복 L사이즈',
    amount: '3,000원',
    short: '실험복',
    dueLeft: '20시간 55분',
  },
  /** u4 · u5: 구해요 목록의 급구 아닌 빌려요 글 */
  {
    id: 'u4',
    author: '체육대생',
    urgent: false,
    timeLeft: '오늘 23:00까지',
    title: ['C타입 충전기 내일 하루만', '빌려주세요'],
    chatTitle: 'C타입 충전기 내일 하루만',
    meta: '12월 8일 (화) 오후 1:00 · 조회 9',
    description: ['내일 하루 종일 수업이라 충전기가 필요해요.', '수업 끝나고 바로 공학관 앞에서', '돌려드릴게요!'],
    time: '내일 오전 9:00 ~ 오후 6:00',
    from: '내일 오전 9:00',
    until: '내일 오후 6:00',
    place: '공학관 앞',
    item: 'C타입 노트북 충전기',
    amount: '5,000원',
    short: '충전기',
    dueLeft: '1일 4시간',
  },
  {
    id: 'u5',
    author: '간호대생',
    urgent: false,
    timeLeft: '12월 12일까지',
    title: ['실습용 흰 가운 M사이즈', '이번 주만 빌려요'],
    chatTitle: '실습용 흰 가운 M사이즈',
    meta: '12월 8일 (화) 오전 11:50 · 조회 15',
    description: ['새로 주문한 가운이 다음 주에 와요 ㅠㅠ', '이번 주 실습 동안만 빌려주시면', '깨끗하게 빨아서 간호관 앞에서 돌려드릴게요!'],
    time: '12월 9일 (수) ~ 12월 11일 (금)',
    from: '12월 9일 (수) 오전 9:00',
    until: '12월 11일 (금) 오후 6:00',
    place: '간호관 앞',
    item: '실습용 흰 가운 (M)',
    amount: '8,000원',
    short: '가운',
    dueLeft: '2일 20시간',
  },
];

/** 구해요 '사요' 글. 빌려요 상세와 같은 화면에 글만 바꿔 씀 */
type BuyDetail = Pick<UrgentDetail, 'id' | 'author' | 'urgent' | 'title' | 'meta' | 'description' | 'time' | 'place' | 'item' | 'amount'> & { timeLeft?: string };

const BUY_DETAILS: BuyDetail[] = [
  {
    id: 's1',
    author: '체육학과',
    urgent: true,
    timeLeft: '1시간 59분 남음',
    title: ['오늘 저녁 경기용', '축구화 270 사요'],
    meta: '12월 8일 (화) 오후 1:20 · 조회 31',
    description: ['오늘 저녁 경기인데 축구화 밑창이 떨어졌어요 ㅠㅠ', '270 사이즈면 브랜드는 상관없어요.', '운동장 앞에서 바로 거래해요!'],
    time: '오늘 오후 3:00 ~ 6:00',
    place: '운동장 앞',
    item: '축구화 270',
    amount: '25,000원',
  },
  {
    id: 's2',
    author: '경영대생',
    urgent: false,
    title: ['공학용 계산기', '카시오 FX-570 구해요'],
    meta: '12월 8일 (화) 오후 12:30 · 조회 20',
    description: ['다음 주 시험에 쓸 공학용 계산기를 찾아요.', 'FX-570 시리즈면 모델은 상관없어요!'],
    time: '평일 오후 1:00 ~ 5:00',
    place: '경영관 앞',
    item: '카시오 FX-570 시리즈',
    amount: '15,000원',
  },
  {
    id: 's3',
    author: '디자인과',
    urgent: false,
    timeLeft: '12월 15일까지',
    title: ['토익 RC·LC 교재 세트', '사요 (필기 괜찮아요)'],
    meta: '12월 7일 (월) 오후 8:10 · 조회 27',
    description: ['1월 토익 시험을 준비하려고 해요.', '필기가 있어도 괜찮고, 최신 개정판이면 좋아요!'],
    time: '평일 오후 6:00 이후',
    place: '도서관 앞',
    item: '토익 RC·LC 교재 세트',
    amount: '12,000원',
  },
];

function useUrgent() {
  const { id = 'u1' } = useParams();
  return DETAILS.find((d) => d.id === id) ?? DETAILS[0];
}

/** 급구 요청 상세 (2565:3301) + 빌려주기 시트 (2567:3342, 주소 ?sheet=lend). 사요 글(s*)은 같은 화면에 글만 바꿈 */
export function UrgentDetailScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const buy = BUY_DETAILS.find((b) => b.id === id);
  const rent = useUrgent();
  const d: BuyDetail = buy ?? rent;
  const [params, setParams] = useSearchParams();
  const sheet = !buy && params.get('sheet') === 'lend';
  const [liked, setLiked] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const { deposit, setDeposit } = useFlow();
  const openChat = () => navigate(`/urgent/${d.id}/chat`);
  const labels = buy
    ? { time: '거래 시간', item: '찾는 물건', amount: '희망 가격', amountNote: null }
    : { time: '대여 시간', item: '필요한 물건', amount: '빌려주면 받을 금액', amountNote: '반납이 확인되면 바로 들어와요' };

  return (
    <Screen
      header={<SubHeader title={d.urgent ? '급구 요청' : '구해요'} backTo={HOME_PATH} />}
      footer={
        <FooterBar className={styles.purchaseBar}>
          <button type="button" className={styles.like} aria-pressed={liked} aria-label={liked ? '찜 취소' : '찜하기'} onClick={() => setLiked(!liked)}>
            <img src={liked ? heartFill : heart24} alt="" className={styles.likeIcon} />
          </button>
          {buy ? (
            /* 사요 글: 채팅하기 · 팔기 둘 다 준비 중 안내 (2026-12-29) */
            <>
              <Button variant="outlined" size="large" label="채팅하기" showIcon={false} onClick={() => setToast('채팅은 준비 중이에요')} />
              <Button variant="alternative" size="large" label="팔기" showIcon={false} onClick={() => setToast('판매 제안은 준비 중이에요')} />
            </>
          ) : (
            <>
              <Button variant="outlined" size="large" label="채팅하기" showIcon={false} onClick={openChat} />
              <Button variant="alternative" size="large" label="빌려주기" showIcon={false} onClick={() => setParams({ sheet: 'lend' })} />
            </>
          )}
        </FooterBar>
      }
      overlay={
        <>
          {sheet ? (
            <BottomSheet
              title="대여 요청을 수락할까요?"
              onClose={() => setParams({}, { replace: true })}
              footer={<Button variant="alternative" size="large" label="빌려주기" showIcon={false} onClick={openChat} />}
            >
              <div className={chat.confirmBody}>
                <InfoList>
                  <InfoRow label="대여 시간" tone="secondary">
                    <span className={chat.leftValue}>{d.time}</span>
                  </InfoRow>
                  <InfoRow label="만날 장소" tone="secondary">
                    <span className={chat.leftValue}>{d.place}</span>
                  </InfoRow>
                </InfoList>
                <div className={styles.deposit}>
                  <div className={styles.depositHead}>
                    <p className="Body-Medium-Default">새로 사면 얼마짜리 물건인가요?</p>
                    <p className={`${styles.secondary} Caption-Regular-Default`}>보증금은 반납이 확인되면 학우에게 돌려줘요</p>
                  </div>
                  <DepositChipGroup
                    items={DEPOSITS.map((x) => ({ range: x.range, amount: won(x.amount) }))}
                    selected={deposit}
                    onSelect={setDeposit}
                    label="물건 값 구간 (보증금)"
                  />
                </div>
                <InfoList>
                  <InfoRow label="반납 후 받을 금액" total>
                    {d.amount}
                  </InfoRow>
                </InfoList>
                <p className={`${chat.warn} Caption-Regular-Default`}>
                  <img src={alert20} alt="" className={chat.warnIcon} />
                  빌려주면 {d.author}님과 채팅방이 열리고, 대여 약속이 만들어져요.
                </p>
              </div>
            </BottomSheet>
          ) : null}
          {toast ? <Toast message={toast} onDone={() => setToast(null)} /> : null}
        </>
      }
    >
      <div className={styles.body}>
        {d.urgent || d.timeLeft ? (
          <div className={styles.metaRow}>
            {d.urgent ? <TagUrgent /> : null}
            {d.timeLeft ? <MetaTimeLeft label={d.timeLeft} /> : null}
          </div>
        ) : null}
        <div className={styles.titleBlock}>
          <h2 className="Heading-Page-Default">
            {d.title.map((line) => (
              <span key={line} className={styles.line}>
                {line}
              </span>
            ))}
          </h2>
          <p className={`${styles.tertiary} Caption-Regular-Default`}>{d.meta}</p>
        </div>
        <div className={styles.profile}>
          <Avatar size={40} />
          <div className={styles.profileText}>
            <p className="Label-Strong-Default">{d.author}</p>
            <p className={`${styles.secondary} Caption-Regular-Default`}>한국대 인증 · 거래 12회</p>
          </div>
          <button type="button" className={`${styles.profileLink} Caption-Regular-Default`} onClick={() => setToast('프로필은 준비 중이에요')}>
            프로필 보기
            <img src={chevron16} alt="" className={styles.chevron} />
          </button>
        </div>
        <p className={`${styles.secondary} Body-Medium-Default`}>
          {d.description.map((line) => (
            <span key={line} className={styles.line}>
              {line}
            </span>
          ))}
        </p>
        <InfoList>
          <InfoRow label={labels.time} tone="secondary"><span className={chat.leftValue}>{d.time}</span></InfoRow>
          <InfoRow label="만날 장소" tone="secondary"><span className={chat.leftValue}>{d.place}</span></InfoRow>
          <InfoRow label={labels.item} tone="secondary"><span className={chat.leftValue}>{d.item}</span></InfoRow>
        </InfoList>
        <div className={styles.amount}>
          <div className={styles.amountLabel}>
            <p className={`${styles.secondary} Body-Medium-Default`}>{labels.amount}</p>
            {labels.amountNote ? <p className={`${styles.tertiary} Caption-Regular-Default`}>{labels.amountNote}</p> : null}
          </div>
          <p className="Price-Strong-XLarge">{d.amount}</p>
        </div>
      </div>
    </Screen>
  );
}

/** '오늘 오후 2:00' → '2시', '오늘 오후 2:30' → '2:30' */
function meetAt(from: string) {
  const t = from.replace('오늘 오후 ', '');
  return t.endsWith(':00') ? `${t.slice(0, -3)}시` : t;
}

type Line = { id: number; side: 'sent' | 'received'; text: string; time: string; read?: boolean };

/** 대여 채팅에 들어온 뒤 '반납 시간'이 되기까지 (시연용으로 실제 시간 대신 2초) */
export const RENTAL_DUE_DELAY_MS = 2000;
/** 반납 시간이 된 대여 채팅. 나갔다 와도 반납 확인 상태로 남음 (새로고침하면 처음부터) */
const dueRentals = new Set<string>();

/** 대여 채팅 (2567:3624): 빌려준 사람 쪽. 반납 확인하기 → 정산 완료 */
export function RentalChatScreen() {
  const navigate = useNavigate();
  const d = useUrgent();
  const [params] = useSearchParams();
  const returned = params.get('returned') === '1';
  const { deposit } = useFlow();
  const depositAmount = won(DEPOSITS[deposit].amount);
  const [lines, setLines] = useState<Line[]>([
    { id: 1, side: 'received', text: `빌려주신다니 정말 감사해요!! ${d.place}으로 갈게요`, time: '오후 1:52' },
    { id: 2, side: 'sent', text: `네 ${meetAt(d.from)}에 ${d.short} 들고 갈게요!`, time: '오후 1:53', read: true },
    { id: 3, side: 'received', text: `🙏 ${d.until.replace('오늘 오후 ', '')} 전에 꼭 돌려드릴게요`, time: '오후 2:04' },
  ]);
  const [toast, setToast] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(100);
  const [due, setDue] = useState(() => returned || dueRentals.has(d.id));
  const untilShort = d.until.replace('오늘 ', '');

  useEffect(() => {
    if (due) return;
    const timer = setTimeout(() => {
      dueRentals.add(d.id);
      setDue(true);
    }, RENTAL_DUE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [due, d.id]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [lines.length, due]);

  return (
    <Screen
      header={
        <>
          <SubHeader title={d.author} subtitle="한국대 인증 · 거래 12회" backTo={`/urgent/${d.id}`} action={<HeaderAction icon={more24} label="더보기" onClick={() => setToast('신고 · 차단은 준비 중이에요')} />} />
          <div className={chat.productBar}>
            <ProductRow title={d.chatTitle} price={d.amount} status={returned ? <StatusTag label="반납완료" tone="muted" /> : <StatusTag label="예약중" />} />
          </div>
          {returned ? null : (
            <AppointmentBanner
              text={due ? `반납 시간이에요 · ${untilShort}` : `반납까지 ${d.dueLeft} 남았어요 · ${untilShort}`}
              onClick={() => document.getElementById('rental-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            />
          )}
          {returned ? null : <DepositBanner status={`보증금 ${depositAmount} 보관 중`} />}
        </>
      }
      footer={<MessageInput onSend={(text) => setLines((l) => [...l, { id: nextId.current++, side: 'sent', text, time: '오후 2:10' }])} onAttach={() => setToast('사진 보내기는 준비 중이에요')} />}
      bodyClassName={chat.messagesBody}
      overlay={toast ? <Toast message={toast} onDone={() => setToast(null)} /> : null}
    >
      <DateDivider label="오늘" />
      {lines.slice(0, 3).map((l) => (
        <ChatBubble key={l.id} side={l.side} time={l.time} read={l.read}>
          {l.text}
        </ChatBubble>
      ))}
      <div className={chat.systemRow} id="rental-card">
        <AppointmentCard
          state="due"
          appointment={{ date: '', time: '', place: d.place }}
          title="대여 약속"
          rows={[
            ['빌려준 시간', d.from],
            ['반납 시간', d.until],
            ['장소', d.place],
          ]}
          dueText={
            returned ? '반납이 확인됐어요. 금액이 들어왔어요' : due ? '물건을 돌려받으면 반납 확인을 눌러 주세요' : '반납 시간에 맞춰 물건을 돌려받은 뒤 반납 처리를 진행해 주세요'
          }
          actionLabel={returned ? '정산 내역 보기' : '반납 확인하기'}
          locked={due ? undefined : `대여 진행 중 · ${untilShort} 반납 예정`}
          onAction={() => navigate(`/urgent/${d.id}/done`)}
        />
        <p className={`${chat.cardMeta} Caption-Regular-Small`}>오후 2:05 · 대여 시작</p>
      </div>
      {lines.slice(3).map((l) => (
        <ChatBubble key={l.id} side={l.side} time={l.time} read={l.read}>
          {l.text}
        </ChatBubble>
      ))}
      {due && !returned ? (
        <p className={`${chat.systemRow} ${chat.cardMeta} Caption-Regular-Small`}>
          반납 시간이 됐어요
        </p>
      ) : null}
      <div ref={endRef} />
    </Screen>
  );
}

/** 정산 완료 (2570:1164) */
export function ReturnDoneScreen() {
  const navigate = useNavigate();
  const d = useUrgent();
  const { deposit } = useFlow();
  return (
    <Screen
      tone="gray"
      header={<SubHeader title="정산 완료" noBack />}
      footer={
        <FooterBar>
          <Button variant="outlined" size="large" label="채팅방으로 가기" showIcon={false} onClick={() => navigate(`/urgent/${d.id}/chat?returned=1`, { replace: true })} />
          <Button variant="main" size="large" label="후기 남기기" showIcon={false} onClick={() => navigate(`/review?from=${d.id}`)} />
        </FooterBar>
      }
    >
      <div className={styles.done}>
        <SuccessMark />
        <div className={styles.message}>
          <h2 className="Heading-Page-Default">반납이 확인됐어요</h2>
          <p className={`${styles.secondary} Body-Medium-Default`}>
            빌려준 물건을 돌려받았어요.
            <br />
            {d.amount}이 바로 들어왔어요.
          </p>
        </div>
        <SummaryCard className={styles.summary}>
          <div className={styles.itemBlock}>
            <p className={`${styles.tertiary} Caption-Regular-Default`}>빌려준 물건</p>
            <p className="Heading-Section-Default">{d.item}</p>
          </div>
          <Divider />
          <InfoList>
            <InfoRow label="빌린 사람" tone="secondary">{d.author}</InfoRow>
            <InfoRow label="대여 시간" tone="secondary">{d.time.replace('오늘 ', '').replace('6:00', '5:40')}</InfoRow>
            <InfoRow label="받는 방법" tone="secondary">토스페이</InfoRow>
            <InfoRow label="보증금" tone="secondary">{won(DEPOSITS[deposit].amount)} 학우에게 반환 완료</InfoRow>
          </InfoList>
          <div className={styles.received}>
            <InfoList>
              <InfoRow label="받은 금액" total>
                {d.amount}
              </InfoRow>
            </InfoList>
            <p className={`${styles.tertiary} ${styles.right} Caption-Regular-Small`}>정산 완료 · 12월 8일 오후 5:41</p>
          </div>
        </SummaryCard>
      </div>
    </Screen>
  );
}
