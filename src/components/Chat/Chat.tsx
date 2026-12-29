import { useState } from 'react';
import type { ReactNode } from 'react';
import calendar20 from '../../assets/icons/calendar-20.svg';
import chevron12 from '../../assets/icons/chevron-right-12.svg';
import plus24 from '../../assets/icons/plus-24.svg';
import send24 from '../../assets/icons/send-24.svg';
import tailReceived from '../../assets/icons/bubble-tail-received.svg';
import tailSent from '../../assets/icons/bubble-tail-sent.svg';
import check16 from '../../assets/icons/check-16-white.svg';
import { Avatar } from '../Avatar/Avatar';
import { MaskIcon } from '../Icon/MaskIcon';
import styles from './Chat.module.css';

/** ChatBubble (2336:1712). Sent: 오른쪽 진한 면 + 읽음 · 시간. Received: 아바타 32 + 흰 면 + 시간 */
export function ChatBubble({ side, time, read, children }: { side: 'sent' | 'received'; time: string; read?: boolean; children: ReactNode }) {
  if (side === 'sent') {
    return (
      <div className={`${styles.row} ${styles.rowSent}`}>
        <div className={styles.bubbleGroupSent}>
          <p className={`${styles.meta} ${styles.metaSent} Caption-Regular-Small`}>
            {read ? <span>읽음</span> : null}
            <span>{time}</span>
          </p>
          <div className={`${styles.bubble} ${styles.sent} Body-Medium-Default`}>
            {children}
            <img src={tailSent} alt="" className={styles.tailSent} />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.row}>
      <div className={styles.bubbleGroupReceived}>
        <Avatar size={32} />
        <div className={`${styles.bubble} ${styles.received} Body-Medium-Default`}>
          {children}
          <img src={tailReceived} alt="" className={styles.tailReceived} />
        </div>
        <p className={`${styles.meta} Caption-Regular-Small`}>{time}</p>
      </div>
    </div>
  );
}

/** Divider Type=Label: 가운데 날짜 */
export function DateDivider({ label }: { label: string }) {
  return (
    <div className={styles.dateDivider}>
      <span className={styles.dateLine} aria-hidden="true" />
      <span className={`${styles.datePill} Caption-Regular-Default`}>{label}</span>
      <span className={styles.dateLine} aria-hidden="true" />
    </div>
  );
}

export type Appointment = { date: string; time: string; place: string };

function Rows({ a, chevron, onRow, custom }: { a: Appointment; chevron?: boolean; onRow?: () => void; custom?: [string, string][] }) {
  const rows: [string, string][] = custom ?? [
    ['날짜', a.date],
    ['시간', a.time],
    ['장소', a.place],
  ];
  return (
    <dl className={styles.apptRows}>
      {rows.map(([label, value]) => (
        <div key={label} className={styles.apptRow}>
          <dt className="Body-Medium-Default">{label}</dt>
          <dd className="Body-Medium-Default">
            {chevron && onRow ? (
              <button type="button" className={styles.apptRowButton} onClick={onRow} aria-label={`${label} 바꾸기, 지금 ${value}`}>
                <span>{value}</span>
                <img src={chevron12} alt="" className={styles.chevron12} />
              </button>
            ) : (
              value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ApptTitle({ title, badge }: { title: string; badge?: string }) {
  return (
    <div className={styles.apptTitle}>
      <span className={styles.apptTitleGroup}>
        <span className={styles.calendarBox}>
          <img src={calendar20} alt="" className={styles.calendarIcon} />
        </span>
        <span className="Label-Strong-Default">{title}</span>
      </span>
      {badge ? <span className={`${styles.badge} Label-Strong-Small`}>{badge}</span> : null}
    </div>
  );
}

/** Card/Appointment (2340:1763): Waiting(보낸 쪽 대기) · Confirmed(확정) · Review(받은 약속 확인) */
/** 구매 확정 뒤 대화 안 카드 (2534:3336): 체크 · 제목 · 안내 · 후기 남기기 */
export function DealDoneCard({ amount, onReview, reviewed }: { amount: string; onReview: () => void; reviewed?: boolean }) {
  return (
    <div className={`${styles.apptCard} ${styles.doneCard}`}>
      <span className={styles.doneMark} aria-hidden="true">
        <img src={check16} alt="" />
      </span>
      <p className="Body-Strong-Large">구매를 확정했어요</p>
      <p className={`${styles.waiting} Body-Medium-Default`}>
        {amount}이 판매자에게 전달됐어요.
        <br />
        거래는 어떠셨나요?
      </p>
      <button type="button" className={`${styles.pill} ${styles.pillBrand} ${styles.cardButton} Label-Strong-Small`} disabled={reviewed} onClick={onReview}>
        {reviewed ? '후기를 보냈어요' : '후기 남기기'}
      </button>
    </div>
  );
}

export function AppointmentCard({
  state,
  appointment,
  onChange,
  onCancel,
  onMap,
  onAction,
  title = '직거래 약속',
  rows,
  dueText = '약속 시간이 지났어요. 물건을 받으셨나요?',
  actionLabel = '구매 확정하기',
  locked,
}: {
  state: 'waiting' | 'confirmed' | 'review' | 'due';
  appointment: Appointment;
  onChange?: () => void;
  onCancel?: () => void;
  onMap?: () => void;
  /** due: 구매 확정하기 */
  onAction?: () => void;
  /** due 카드를 대여 약속(2567:3624)처럼 바꿔 쓸 때 */
  title?: string;
  rows?: [string, string][];
  dueText?: string;
  actionLabel?: string;
  /** 대여 진행 중: 버튼 대신 회색 안내 띠 (예: '대여 진행 중 · 오후 6:00 반납 예정') */
  locked?: string;
}) {
  if (state === 'waiting') {
    return (
      <div className={styles.apptCard}>
        <ApptTitle title="직거래 약속" />
        <Rows a={appointment} />
        <p className={`${styles.waiting} Label-Strong-Default`}>상대방의 확정을 기다리고 있어요</p>
      </div>
    );
  }
  if (state === 'due') {
    return (
      <div className={styles.apptCard}>
        <ApptTitle title={title} />
        <Rows a={appointment} custom={rows} />
        <p className={`${styles.waiting} ${locked ? '' : styles.nowrap} Label-Strong-Default`}>{dueText}</p>
        <div className={styles.apptActions}>
          {locked ? (
            <p className={`${styles.pill} ${styles.pillLocked} Label-Strong-Small`}>{locked}</p>
          ) : (
            <button type="button" className={`${styles.pill} ${styles.pillBrand} Label-Strong-Small`} onClick={onAction}>
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    );
  }
  if (state === 'review') {
    return (
      <div className={styles.apptCard}>
        <ApptTitle title="약속 정보를 확인해 주세요" />
        <Rows a={appointment} chevron onRow={onChange} />
      </div>
    );
  }
  return (
    <div className={styles.apptCard} id="appointment-card" tabIndex={-1}>
      <ApptTitle title="직거래 약속" badge="약속이 확정됐어요" />
      <Rows a={appointment} />
      <button type="button" className={`${styles.mapLink} Label-Strong-Small`} onClick={onMap}>
        지도 보기
        <img src={chevron12} alt="" className={styles.chevron12} />
      </button>
      <div className={styles.apptActions}>
        <button type="button" className={`${styles.pill} ${styles.pillGray} Label-Strong-Small`} onClick={onChange}>
          변경
        </button>
        <button type="button" className={`${styles.pill} ${styles.pillDanger} Label-Strong-Small`} onClick={onCancel}>
          취소
        </button>
      </div>
    </div>
  );
}

/** Banner/Appointment (2453:2356): 확정된 약속을 채팅 위에 고정. 누르면 약속 카드로 */
export function AppointmentBanner({ text, onClick }: { text: string; onClick: () => void }) {
  return (
    <button type="button" className={styles.banner} onClick={onClick}>
      <span className={styles.calendarBox}>
        <img src={calendar20} alt="" className={styles.calendarIcon} />
      </span>
      <span className={`${styles.bannerText} Label-Strong-Small`}>{text}</span>
      <img src={chevron12} alt="" className={styles.chevron12} />
    </button>
  );
}

/** Input/Search Type=Message (2340:1710): 첨부 + 입력 칸 + 보내기(글을 쓰면 켜짐) */
export function MessageInput({ onSend, onAttach }: { onSend: (text: string) => void; onAttach?: () => void }) {
  const [text, setText] = useState('');
  const ready = text.trim().length > 0;
  return (
    <form
      className={styles.inputBar}
      onSubmit={(e) => {
        e.preventDefault();
        if (!ready) return;
        onSend(text.trim());
        setText('');
      }}
    >
      <button type="button" className={styles.attach} aria-label="사진 보내기" onClick={onAttach}>
        <img src={plus24} alt="" />
      </button>
      <label className={styles.field}>
        <span className="visually-hidden">메시지</span>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="메시지를 입력하세요" className={`${styles.fieldInput} Body-Medium-Default`} />
      </label>
      <button type="submit" className={`${styles.send} ${ready ? styles.sendReady : ''}`} aria-label="보내기" disabled={!ready}>
        <MaskIcon src={send24} width="var(--size-icon-24)" className={styles.sendIcon} />
      </button>
    </form>
  );
}

/** Banner/Deposit (3421:5834): 약속 배너 아래 보증금 보관 띠. Status 글자 + 설명 */
export function DepositBanner({ status, note = '반납하면 학우에게 돌려줘요' }: { status: string; note?: string }) {
  return (
    <p className={styles.depositBanner}>
      <span className={styles.depositDot} aria-hidden="true" />
      <span className="Label-Strong-Small">{status}</span>
      <span className={`${styles.depositNote} Body-Medium-Small`}>· {note}</span>
    </p>
  );
}
