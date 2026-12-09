import type { ReactNode } from 'react';
import alert20 from '../../assets/icons/alert-20.svg';
import check32 from '../../assets/icons/check-32.svg';
import styles from './Info.module.css';

/** Notice (2350:1842): 회색 바탕 안내 문구, 선택적으로 주의 아이콘 */
export function Notice({ children, icon, className }: { children: ReactNode; icon?: boolean; className?: string }) {
  return (
    <div className={[styles.notice, className].filter(Boolean).join(' ')}>
      {icon ? <img src={alert20} alt="" className={styles.noticeIcon} /> : null}
      <p className="Body-Medium-Default">{children}</p>
    </div>
  );
}

/** InfoRow (2345:1800): 라벨(폭 64) : 값. total은 합계 줄 */
export function InfoRow({ label, children, total, tone }: { label: string; children: ReactNode; total?: boolean; tone?: 'secondary' }) {
  return (
    <div className={`${styles.infoRow} ${total ? styles.total : ''} ${tone === 'secondary' ? styles.secondaryRow : ''}`}>
      <dt className={total ? 'Label-Strong-Default' : 'Body-Medium-Default'}>{label}</dt>
      <dd className={total ? 'Price-Strong-Large' : 'Body-Medium-Default'}>{children}</dd>
    </div>
  );
}

export function InfoList({ children, className }: { children: ReactNode; className?: string }) {
  return <dl className={[styles.infoList, className].filter(Boolean).join(' ')}>{children}</dl>;
}

/** Tag/Status (2451:2311): 판매중 · 예약중 · 거래완료 · 대여중 */
export function StatusTag({ label, tone = 'brand' }: { label: string; tone?: 'brand' | 'dark' | 'muted' }) {
  return <span className={`${styles.status} ${styles[`status_${tone}`]} Caption-Medium-Small`}>{label}</span>;
}

/** ListItem Type=Product (2340:1705): 사진 48 · 상품명 · 가격 (+상태, +버튼) */
export function ProductRow({
  image,
  title,
  price,
  status,
  action,
  size = 48,
}: {
  image?: string;
  title: string;
  price: ReactNode;
  status?: ReactNode;
  action?: ReactNode;
  size?: 48 | 56;
}) {
  return (
    <div className={styles.productRow}>
      {image ? <img src={image} alt="" className={`${styles.productThumb} ${size === 56 ? styles.thumb56 : ''}`} /> : null}
      <div className={styles.productText}>
        <p className={`${styles.ellipsis} Label-Strong-Default`}>{title}</p>
        <div className={styles.metaRow}>
          <span className="Price-Strong-Default">{price}</span>
          {status}
        </div>
      </div>
      {action}
    </div>
  );
}

/** 완료 표시: 라임 원 64 + 체크 32 */
export function SuccessMark() {
  return (
    <span className={styles.success} aria-hidden="true">
      <img src={check32} alt="" className={styles.successIcon} />
    </span>
  );
}

/** 흰 카드 (Summary): 반경 16, 패딩 20, 옅은 그림자 */
export function SummaryCard({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={[styles.summary, className].filter(Boolean).join(' ')}>{children}</section>;
}

export function Divider({ className }: { className?: string }) {
  return <hr className={[styles.divider, className].filter(Boolean).join(' ')} />;
}
