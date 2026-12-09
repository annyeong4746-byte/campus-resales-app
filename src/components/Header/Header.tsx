import schoolCheck from '../../assets/icons/school-check.svg';
import schoolCaret from '../../assets/icons/school-caret.svg';
import schoolCaretDark from '../../assets/icons/school-caret-dark.svg';
import backIcon from '../../assets/icons/back-hit.svg';
import searchWhite from '../../assets/icons/search-white.svg';
import bellWhite from '../../assets/icons/bell-white.svg';
import heartWhite from '../../assets/icons/heart-white.svg';
import searchDark from '../../assets/icons/search-dark.svg';
import bellDark from '../../assets/icons/bell-dark.svg';
import heartDark from '../../assets/icons/heart-dark.svg';
import { useNavigate } from 'react-router';
import { IconButton } from '../IconButton/IconButton';
import styles from './Header.module.css';

type Props = {
  /** onImage: 홈 사진 위(흰 아이콘), light: 흰 화면(진한 아이콘) */
  theme: 'onImage' | 'light';
  school?: string;
  /** 홈 펼침: 학교 선택 자리에 뒤로가기 */
  onBack?: () => void;
  className?: string;
};

/** Header Type=Main (2219:1279) */
export function Header({ theme, school = '한국대', onBack, className }: Props) {
  const dark = theme === 'light';
  const navigate = useNavigate();
  return (
    <header className={[styles.header, onBack ? styles.withBack : '', className].filter(Boolean).join(' ')}>
      {onBack ? (
        <button type="button" className={styles.back} aria-label="뒤로가기" onClick={onBack}>
          <img src={backIcon} alt="" className={styles.backIcon} />
        </button>
      ) : (
        <button type="button" className={`${styles.school} ${dark ? styles.schoolDark : ''}`} aria-label={`학교 선택: ${school}`} onClick={() => navigate('/verify')}>
          <img src={schoolCheck} alt="" className={styles.check} />
          <span className="Price-Strong-Large">{school}</span>
          <img src={dark ? schoolCaretDark : schoolCaret} alt="" className={styles.caret} />
        </button>
      )}
      <div className={styles.actions}>
        <IconButton icon={dark ? searchDark : searchWhite} label="검색" onClick={() => navigate('/search')} />
        <IconButton icon={dark ? bellDark : bellWhite} label="알림" badge={3} />
        <IconButton icon={dark ? heartDark : heartWhite} label="찜 목록" onClick={() => navigate('/products')} />
      </div>
    </header>
  );
}
