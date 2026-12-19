import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import searchIcon from '../../assets/icons/search-24.svg';
import { Avatar } from '../../components/Avatar/Avatar';
import { Button } from '../../components/Button/Button';
import { TextField } from '../../components/Form/Form';
import { SubHeader } from '../../components/Header/SubHeader';
import { SuccessMark } from '../../components/Info/Info';
import { Toast } from '../../components/Overlay/Overlay';
import { useFlow } from '../../data/flows';
import { rememberVerified, startedAtVerify } from '../../data/verifyStart';
import { FooterBar, Screen } from '../../layout/Screen';
import styles from './Verify.module.css';

/** 학교 목록 (시안 2개 + 검색 확인용 예시) */
const SCHOOLS = [
  { name: '한국대학교', area: '경기 부천시', domain: 'hankook.ac.kr' },
  { name: '한국대학교 대학원', area: '경기 부천시', domain: 'hankook.ac.kr' },
  { name: '서울대학교', area: '서울 관악구', domain: 'snu.ac.kr' },
  { name: '연세대학교', area: '서울 서대문구', domain: 'yonsei.ac.kr' },
];
const CODE_LENGTH = 6;
const TIMER_SECONDS = 5 * 60;

/** Progress/Step (2564:3315): 3단계 막대, 지난 · 현재 단계는 라임 */
function Steps({ now }: { now: 1 | 2 | 3 }) {
  return (
    <div className={styles.steps}>
      <span className="visually-hidden">3단계 중 {now}단계</span>
      {[1, 2, 3].map((n) => (
        <span key={n} className={`${styles.bar} ${n <= now ? styles.barOn : ''}`} aria-hidden="true" />
      ))}
    </div>
  );
}

function Title({ lines, sub }: { lines: string[]; sub: string }) {
  return (
    <div className={styles.title}>
      <h2 className="Heading-Page-Default">
        {lines.map((l) => (
          <span key={l} className={styles.line}>
            {l}
          </span>
        ))}
      </h2>
      <p className={`${styles.secondary} Body-Medium-Default`}>{sub}</p>
    </div>
  );
}

/** 학교 인증 · 학교 찾기 (2575:3860) */
export function VerifySchoolScreen() {
  const navigate = useNavigate();
  const { verify, setVerify } = useFlow();
  const [query, setQuery] = useState('한국');
  const [toast, setToast] = useState<string | null>(null);
  const results = SCHOOLS.filter((s) => query.trim() && s.name.includes(query.trim()));
  const picked = results.some((s) => s.name === verify.school);

  return (
    <Screen
      header={<SubHeader title="학교 인증" noBack={startedAtVerify} />}
      footer={
        <FooterBar>
          <Button variant="alternative" size="large" label="다음" showIcon={false} disabled={!picked} onClick={() => navigate('/verify/mail')} />
        </FooterBar>
      }
      overlay={toast ? <Toast message={toast} onDone={() => setToast(null)} /> : null}
    >
      <div className={styles.body}>
        <Steps now={1} />
        <Title lines={['다니는 학교를', '찾아 주세요']} sub="같은 학교 학생끼리만 거래할 수 있어요." />
        <label className={styles.search}>
          <img src={searchIcon} alt="" className={styles.searchIcon} />
          <span className="visually-hidden">학교 이름</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="학교 이름을 입력하세요" className={`${styles.searchInput} Body-Medium-Default`} />
        </label>
        <div role="radiogroup" aria-label="검색된 학교" className={styles.results}>
          {results.map((s) => {
            const on = verify.school === s.name;
            return (
              <label key={s.name} className={`${styles.radioRow} radio-option`}>
                <input type="radio" name="school" className="visually-hidden" checked={on} onChange={() => setVerify({ school: s.name })} />
                <span className={`${styles.radio} ${on ? styles.radioOn : ''}`} aria-hidden="true" />
                <span className="Body-Medium-Default">
                  {s.name} · {s.area}
                </span>
              </label>
            );
          })}
          {query.trim() && results.length === 0 ? <p className={`${styles.tertiary} Body-Medium-Default`}>찾는 학교가 없어요.</p> : null}
        </div>
        <button type="button" className={`${styles.request} Caption-Regular-Default`} onClick={() => setToast('학교 추가 요청은 준비 중이에요')}>
          찾는 학교가 없나요?&nbsp;&nbsp;학교 추가 요청하기 ›
        </button>
      </div>
    </Screen>
  );
}

/** 학교 인증 · 메일 인증 (2575:3959). 서버가 없어서 6자리 숫자면 인증돼요 */
export function VerifyMailScreen() {
  const navigate = useNavigate();
  const { verify, setVerify } = useFlow();
  const school = SCHOOLS.find((s) => s.name === verify.school) ?? SCHOOLS[0];
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [left, setLeft] = useState(TIMER_SECONDS);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (left <= 0) return;
    const t = window.setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [left]);

  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');

  const submit = () => {
    if (left <= 0) return setError('시간이 지났어요. 인증번호를 다시 받아 주세요.');
    if (code.length !== CODE_LENGTH) return setError('인증번호가 맞지 않아요. 다시 확인해 주세요.');
    setVerify({ verified: true });
    rememberVerified();
    navigate('/verify/done', { replace: true });
  };

  return (
    <Screen
      header={<SubHeader title="학교 인증" />}
      footer={
        <FooterBar>
          <Button variant="alternative" size="large" label="인증하기" showIcon={false} onClick={submit} />
        </FooterBar>
      }
      overlay={toast ? <Toast message={toast} onDone={() => setToast(null)} /> : null}
    >
      <div className={styles.body}>
        <Steps now={2} />
        <Title lines={['학교 메일로', '인증번호를 보냈어요']} sub={`메일함에서 ${CODE_LENGTH}자리 번호를 확인해 주세요.`} />
        <TextField
          label="학교 이메일"
          value={`${verify.email}@${school.domain}`}
          readOnly
          action={
            <button
              type="button"
              className={`${styles.resend} Label-Strong-Small`}
              onClick={() => {
                setLeft(TIMER_SECONDS);
                setCode('');
                setError(undefined);
                setToast('인증번호를 다시 보냈어요');
              }}
            >
              다시 받기
            </button>
          }
        />
        <div className={styles.code}>
          <TextField
            label={`인증번호 ${CODE_LENGTH}자리`}
            value={code}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={CODE_LENGTH}
            placeholder="숫자 6자리"
            error={error}
            onChange={(e) => {
              setCode(e.target.value.replace(/\D/g, ''));
              setError(undefined);
            }}
          />
          <p className={`${styles.timer} Caption-Regular-Default`} aria-live="off">
            <span className={styles.tertiary}>남은 시간</span>
            <strong className="Label-Strong-Small">
              {mm}:{ss}
            </strong>
          </p>
        </div>
      </div>
    </Screen>
  );
}

/** 학교 인증 · 인증 완료 (2575:4058) */
export function VerifyDoneScreen() {
  const navigate = useNavigate();
  const { verify } = useFlow();
  const short = verify.school.replace('학교', '').replace(' 대학원', '');
  return (
    <Screen
      header={<SubHeader title="학교 인증" />}
      footer={
        <FooterBar>
          <Button variant="alternative" size="large" label="시작하기" showIcon={false} onClick={() => navigate('/', { replace: true })} />
        </FooterBar>
      }
    >
      <div className={styles.body}>
        <Steps now={3} />
        <SuccessMark />
        <Title lines={[`${short} 인증이`, '끝났어요']} sub="이제 같은 학교 학생들과 안전하게 거래할 수 있어요." />
        <div className={styles.profileCard}>
          <Avatar size={40} />
          <div className={styles.profileText}>
            <p className="Label-Strong-Default">홍길동</p>
            <p className={`${styles.secondary} Caption-Regular-Default`}>{verify.school} 인증 · 2026.12.08</p>
          </div>
        </div>
        <p className={`${styles.tertiary} Caption-Regular-Default`}>프로필과 채팅에 학교 인증 표시가 붙어요</p>
      </div>
    </Screen>
  );
}
