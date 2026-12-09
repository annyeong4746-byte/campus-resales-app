import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import chevronLeft from '../../assets/icons/chevron-left-24.svg';
import schoolCheck from '../../assets/icons/school-check.svg';
import styles from './SubHeader.module.css';

type Props = {
  title: string;
  subtitle?: string;
  /** 제목 앞 학교 인증 표시 (채팅 상대) */
  verified?: boolean;
  /** 오른쪽 44 자리 (공유 · 닫기 등). 없으면 빈 자리로 제목을 가운데 맞춤 */
  action?: ReactNode;
  /** 뒤로가기를 누르면 갈 곳. 없으면 브라우저 뒤로 */
  backTo?: string;
  /** 뒤로가기 버튼 없음 (완료 화면) */
  noBack?: boolean;
};

/** Header Type=Sub (2293:1197): 뒤로가기 · 가운데 제목(18/24) · 선택 액션 */
export function SubHeader({ title, subtitle, verified, action, backTo, noBack }: Props) {
  const navigate = useNavigate();
  const goBack = () => {
    if (backTo) navigate(backTo);
    else if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };
  return (
    <header className={styles.header}>
      {noBack ? (
        <span className={styles.slot} aria-hidden="true" />
      ) : (
        <button type="button" className={styles.slot} aria-label="뒤로가기" onClick={goBack}>
          <img src={chevronLeft} alt="" className={styles.icon} />
        </button>
      )}
      <div className={styles.titleGroup}>
        <div className={styles.titleRow}>
          {verified ? <img src={schoolCheck} alt="학교 인증" className={styles.verified} /> : null}
          <h1 className="Heading-Section-Default">{title}</h1>
        </div>
        {subtitle ? <p className={`${styles.subtitle} Caption-Regular-Default`}>{subtitle}</p> : null}
      </div>
      <div className={styles.slot}>{action}</div>
    </header>
  );
}

/** 오른쪽 액션 자리용 아이콘 버튼 (44 터치, 24 아이콘) */
export function HeaderAction({ icon, label, onClick }: { icon: string; label: string; onClick?: () => void }) {
  return (
    <button type="button" className={styles.action} aria-label={label} onClick={onClick}>
      <img src={icon} alt="" className={styles.icon} />
    </button>
  );
}
