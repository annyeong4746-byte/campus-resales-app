import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import calculator from '../../assets/images/product-calculator.jpg';
import alert20 from '../../assets/icons/alert-20.svg';
import more24 from '../../assets/icons/more-24.svg';
import { Button } from '../../components/Button/Button';
import { AppointmentBanner, AppointmentCard, ChatBubble, DateDivider, DealDoneCard, MessageInput } from '../../components/Chat/Chat';
import { HeaderAction, SubHeader } from '../../components/Header/SubHeader';
import { InfoList, InfoRow, ProductRow, StatusTag } from '../../components/Info/Info';
import { BottomSheet, Toast } from '../../components/Overlay/Overlay';
import { useFlow } from '../../data/flows';
import { Screen } from '../../layout/Screen';
import styles from './Chat.module.css';

type Line = { id: number; side: 'sent' | 'received'; text: string; time: string; read?: boolean };

const MEETING: Line[] = [
  { id: 1, side: 'received', text: '도착했어요! 로비 입구 쪽에 있어요', time: '오후 2:58' },
  { id: 2, side: 'sent', text: '네 지금 내려가요!', time: '오후 2:59', read: true },
  { id: 3, side: 'received', text: '잘 받으셨죠? 시험 잘 보세요 😊', time: '오후 3:06' },
];

/**
 * 거래 당일 채팅: 구매 확정 요청 (2534:2836) → 구매 확정 바텀시트 (2534:3026) → 거래 완료 (2534:3336)
 * '/chat/room/paid'는 확정 전, '/chat/room/done'은 확정 뒤 모습으로 엽니다.
 */
export function DealChatScreen({ done: startDone }: { done?: boolean }) {
  const navigate = useNavigate();
  const { deal, setDeal } = useFlow();
  const [done, setDone] = useState(Boolean(startDone || deal.confirmed));
  const [lines, setLines] = useState<Line[]>(MEETING);
  const [thanks, setThanks] = useState(Boolean(startDone || deal.confirmed));
  const [after, setAfter] = useState<Line[]>([]);
  const [sheet, setSheet] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(100);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [lines.length, after.length, done, thanks]);

  useEffect(() => {
    if (!done || thanks) return;
    const t = window.setTimeout(() => setThanks(true), 1500);
    return () => window.clearTimeout(t);
  }, [done, thanks]);

  const confirm = () => {
    setSheet(false);
    setDone(true);
    setDeal({ confirmed: true });
  };

  const send = (text: string) => {
    const line: Line = { id: nextId.current++, side: 'sent', text, time: '오후 3:30' };
    if (done) setAfter((l) => [...l, line]);
    else setLines((l) => [...l, line]);
  };

  return (
    <Screen
      header={
        <>
          <SubHeader title="공과대생" subtitle="한국대 인증 · 거래 12회" backTo="/chat" action={<HeaderAction icon={more24} label="더보기" onClick={() => setToast('신고 · 차단은 준비 중이에요')} />} />
          <div className={styles.productBar}>
            <ProductRow image={calculator} title="공학용 계산기 카시오 정품" price="12,000원" status={done ? <StatusTag label="거래완료" tone="muted" /> : <StatusTag label="예약중" />} />
          </div>
          {done ? null : <AppointmentBanner text={`${deal.date} ${deal.time} · ${deal.place}`} onClick={() => document.getElementById('due-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' })} />}
        </>
      }
      footer={<MessageInput onSend={send} onAttach={() => setToast('사진 보내기는 준비 중이에요')} />}
      bodyClassName={styles.messagesBody}
      overlay={
        <>
          {sheet ? (
            <BottomSheet title="물건을 잘 받으셨나요?" onClose={() => setSheet(false)} footer={<Button variant="alternative" size="large" label="구매 확정하기" showIcon={false} onClick={confirm} />}>
              <div className={styles.confirmBody}>
                <ProductRow image={calculator} title="공학용 계산기 카시오 정품" price="12,000원" size={56} />
                <InfoList className={styles.confirmRows}>
                  <InfoRow label="거래 약속" tone="secondary">
                    <span className={styles.leftValue}>{deal.date} {deal.time}</span>
                  </InfoRow>
                  <InfoRow label="거래 장소" tone="secondary">
                    <span className={styles.leftValue}>{deal.place}</span>
                  </InfoRow>
                  <InfoRow label="판매자에게 전달할 금액" total>
                    12,000원
                  </InfoRow>
                </InfoList>
                <p className={`${styles.warn} Caption-Regular-Default`}>
                  <img src={alert20} alt="" className={styles.warnIcon} />
                  확정하면 12,000원이 판매자에게 바로 전달되고, 되돌릴 수 없어요.
                </p>
              </div>
            </BottomSheet>
          ) : null}
          {toast ? <Toast message={toast} onDone={() => setToast(null)} /> : null}
        </>
      }
    >
      <DateDivider label="12월 9일 (수)" />
      {lines.map((l) => (
        <ChatBubble key={l.id} side={l.side} time={l.time} read={l.read}>
          {l.text}
        </ChatBubble>
      ))}
      <div className={styles.systemRow} id="due-card">
        {done ? (
          <DealDoneCard amount="12,000원" onReview={() => navigate('/review')} reviewed={deal.reviewed} />
        ) : (
          <AppointmentCard state="due" appointment={{ date: deal.date, time: deal.time, place: deal.place }} onAction={() => setSheet(true)} />
        )}
        <p className={`${styles.cardMeta} Caption-Regular-Small`}>{done ? '오후 3:22' : '오후 3:20 · 거래 시간이 지났어요'}</p>
      </div>
      {thanks ? (
        <ChatBubble side="received" time="오후 3:24">
          확정 감사해요! 계산기 잘 쓰세요 😊
        </ChatBubble>
      ) : null}
      {after.map((l) => (
        <ChatBubble key={l.id} side={l.side} time={l.time}>
          {l.text}
        </ChatBubble>
      ))}
      <div ref={endRef} />
    </Screen>
  );
}
