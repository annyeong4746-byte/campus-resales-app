import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import calculator from '../../assets/images/product-calculator.jpg';
import more24 from '../../assets/icons/more-24.svg';
import { Button } from '../../components/Button/Button';
import { Calendar, dayLabel } from '../../components/Calendar/Calendar';
import type { Day } from '../../components/Calendar/Calendar';
import { AppointmentBanner, AppointmentCard, ChatBubble, DateDivider, MessageInput } from '../../components/Chat/Chat';
import type { Appointment } from '../../components/Chat/Chat';
import { ChipGroup } from '../../components/Chip/Chip';
import { SelectField } from '../../components/Form/Form';
import { HeaderAction, SubHeader } from '../../components/Header/SubHeader';
import { Notice, ProductRow, StatusTag } from '../../components/Info/Info';
import { BottomSheet, Dialog, Toast } from '../../components/Overlay/Overlay';
import { useFlow } from '../../data/flows';
import { Screen } from '../../layout/Screen';
import styles from './Chat.module.css';

/** 달력의 '오늘' (Figma 약속 잡기 시안 기준 2026-12-07) */
export const DEMO_TODAY: Day = { y: 2026, m: 12, d: 7 };
const TIMES = ['오후 2:00', '오후 2:30', '오후 3:00', '오후 3:30', '오후 4:00', '오후 4:30', '오후 5:00'];
const PLACES = ['공학관 1층 로비', '학생회관 앞', '중앙도서관 입구', '정문 버스정류장'];

type Msg =
  | { id: number; kind: 'sent' | 'received'; text: string; time: string; read?: boolean }
  | { id: number; kind: 'appt'; owner: 'me' | 'them'; time: string }
  | { id: number; kind: 'system'; text: string };

type NewMsg = Msg extends infer T ? (T extends Msg ? Omit<T, 'id'> : never) : never;

const BASE: Msg[] = [
  { id: 1, kind: 'sent', text: '안녕하세요!\n공학용 계산기 아직 판매 중인가요?', time: '오후 2:03', read: true },
  { id: 2, kind: 'received', text: '네, 아직 판매 중이에요 😊', time: '오후 2:04' },
  { id: 3, kind: 'sent', text: '직거래 가능할까요? 언제쯤 괜찮으세요?', time: '오후 2:05', read: true },
];

/**
 * 1:1 채팅 (2341:1725 약속 잡기 · 2360:2371 바텀시트 · 2536:2717 취소 확인 · 2480:2677 약속 확인)
 * mode='propose': 내가 약속을 보내고 상대가 확정 / mode='review': 상대가 보낸 약속을 내가 확인
 */
export function ChatRoomScreen({ mode }: { mode: 'propose' | 'review' }) {
  const { setDeal } = useFlow();
  const [messages, setMessages] = useState<Msg[]>(() =>
    mode === 'propose'
      ? [...BASE, { id: 4, kind: 'received', text: '내일 오후면 괜찮아요.\n공학관 쪽이면 편해요!', time: '오후 2:06' }]
      : [
          ...BASE,
          { id: 4, kind: 'received', text: '내일 오후 3시, 공학관 로비 어떠세요?\n약속 보내드릴게요!', time: '오후 2:06' },
          { id: 5, kind: 'appt', owner: 'them', time: '오후 2:06' },
        ],
  );
  const [status, setStatus] = useState<'none' | 'waiting' | 'confirmed' | 'review'>(mode === 'review' ? 'review' : 'none');
  const [appt, setAppt] = useState<{ day: Day; time: number; place: string }>({ day: { y: 2026, m: 12, d: 9 }, time: 2, place: PLACES[0] });
  const [sheet, setSheet] = useState(false);
  const [draft, setDraft] = useState(appt);
  const [cancelAsk, setCancelAsk] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(100);

  const shown: Appointment = { date: dayLabel(appt.day, true), time: TIMES[appt.time], place: appt.place };

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages.length, status]);

  const push = (m: NewMsg) => setMessages((list) => [...list, { ...m, id: nextId.current++ } as Msg]);

  // 상대가 잠시 뒤 확정하는 흐름 (데모)
  useEffect(() => {
    if (status !== 'waiting') return;
    const t = window.setTimeout(() => {
      push({ kind: 'received', text: '네 확인했어요! 확정 눌러둘게요', time: '오후 2:08' });
      setStatus('confirmed');
      setDeal({ scheduled: true, date: dayLabel(appt.day, true), time: TIMES[appt.time], place: appt.place });
    }, 1800);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const openSheet = () => {
    setDraft(appt);
    setSheet(true);
  };

  const propose = () => {
    setAppt(draft);
    setSheet(false);
    // 이전 약속 카드(받은 약속 포함)를 빼고 새로 제안
    setMessages((list) => list.filter((m) => m.kind !== 'appt'));
    push({ kind: 'appt', owner: 'me', time: '오후 2:07' });
    setStatus('waiting');
  };

  const confirmReview = () => {
    setStatus('confirmed');
    setDeal({ scheduled: true, date: dayLabel(appt.day, true), time: TIMES[appt.time], place: appt.place });
    push({ kind: 'sent', text: '확인했어요! 내일 봬요 😊', time: '오후 2:07', read: true });
  };

  const cancel = () => {
    setCancelAsk(false);
    setMessages((list) => list.filter((m) => m.kind !== 'appt'));
    push({ kind: 'system', text: '약속을 취소했어요' });
    setStatus('none');
    setDeal({ scheduled: false });
  };

  const goCard = () => {
    const card = document.getElementById('appointment-card');
    card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card?.focus({ preventScroll: true });
  };

  const tag = status === 'confirmed' ? <StatusTag label="예약중" /> : <StatusTag label="판매중" />;
  const action =
    status === 'none' ? (
      <button type="button" className={`${styles.rowAction} Label-Strong-Small`} onClick={openSheet}>
        약속 잡기
      </button>
    ) : status === 'review' ? (
      <button type="button" className={`${styles.rowAction} Label-Strong-Small`} onClick={goCard}>
        약속 보기
      </button>
    ) : undefined;

  return (
    <Screen
      header={
        <>
          <SubHeader title="공과대생" subtitle="한국대 인증 · 거래 12회" backTo="/chat" action={<HeaderAction icon={more24} label="더보기" onClick={() => setToast('신고 · 차단은 준비 중이에요')} />} />
          <div className={styles.productBar}>
            <ProductRow image={calculator} title="공학용 계산기 카시오 정품" price="12,000원" status={tag} action={action} />
          </div>
          {status === 'confirmed' ? <AppointmentBanner text={`${shown.date} ${shown.time} · ${shown.place}`} onClick={goCard} /> : null}
        </>
      }
      footer={<MessageInput onSend={(text) => push({ kind: 'sent', text, time: '오후 2:10' })} onAttach={() => setToast('사진 보내기는 준비 중이에요')} />}
      bodyClassName={styles.messagesBody}
      overlay={
        <>
          {sheet ? (
            <BottomSheet
              title="약속 잡기"
              onClose={() => setSheet(false)}
              footer={<Button variant="alternative" size="large" label={`${dayLabel(draft.day)} ${TIMES[draft.time]} 제안하기`} showIcon={false} onClick={propose} />}
            >
              <div className={styles.sheetBody}>
                <div className={styles.sheetSection}>
                  <Calendar value={draft.day} today={DEMO_TODAY} onChange={(day) => setDraft({ ...draft, day })} />
                </div>
                <div className={`${styles.sheetSection} ${styles.timeSection}`}>
                  <p className={`${styles.sheetLabel} Label-Strong-Small`}>시간</p>
                  <ChipGroup items={TIMES} selected={draft.time} onSelect={(time) => setDraft({ ...draft, time })} label="시간" className={styles.timeChips} />
                </div>
                <div className={styles.sheetSection}>
                  <SelectField label="장소" value={draft.place} options={PLACES} onChange={(place) => setDraft({ ...draft, place })} />
                </div>
              </div>
            </BottomSheet>
          ) : null}
          {cancelAsk ? (
            <Dialog
              title="약속을 취소할까요?"
              description={'취소하면 공과대생님에게 알림이 가고,\n예약중 표시가 풀려요.'}
              confirmLabel="취소하기"
              danger
              onCancel={() => setCancelAsk(false)}
              onConfirm={cancel}
            />
          ) : null}
          {toast ? <Toast message={toast} onDone={() => setToast(null)} /> : null}
        </>
      }
    >
      <Notice icon className={styles.chatNotice}>
        외부 메신저 연락이나 선입금 요청은 사기일 수 있어요. 대화와 거래는 앱 안에서 해주세요.
      </Notice>
      <DateDivider label="12월 8일 (화)" />
      {messages.map((m) => (
        <MessageView
          key={m.id}
          m={m}
          card={
            m.kind === 'appt' ? (
              <AppointmentCard
                state={status === 'confirmed' ? 'confirmed' : status === 'review' ? 'review' : 'waiting'}
                appointment={shown}
                onChange={openSheet}
                onCancel={() => setCancelAsk(true)}
                onMap={() => setToast('지도는 준비 중이에요')}
              />
            ) : null
          }
          onConfirm={confirmReview}
          reviewing={status === 'review'}
        />
      ))}
      <div ref={endRef} />
    </Screen>
  );
}

function MessageView({ m, card, onConfirm, reviewing }: { m: Msg; card: ReactNode; onConfirm: () => void; reviewing: boolean }) {
  if (m.kind === 'system') {
    return <DateDivider label={m.text} />;
  }
  if (m.kind === 'appt') {
    if (m.owner === 'them') {
      return (
        <div className={styles.receivedCard}>
          <span className={styles.avatarGap} aria-hidden="true" />
          <div className={styles.cardColumn}>
            {card}
            {reviewing ? <Button variant="alternative" size="large" label="확인했어요" showIcon={false} onClick={onConfirm} className={styles.fullButton} /> : null}
            <p className={`${styles.cardMeta} Caption-Regular-Small`}>{m.time}</p>
          </div>
        </div>
      );
    }
    return (
      <div className={styles.systemRow}>
        {card}
        <p className={`${styles.cardMeta} Caption-Regular-Small`}>{m.time} · 내가 보낸 약속</p>
      </div>
    );
  }
  return (
    <ChatBubble side={m.kind} time={m.time} read={m.read}>
      {m.text}
    </ChatBubble>
  );
}
