import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import calculator from '../../assets/images/product-calculator.jpg';
import star28 from '../../assets/icons/star-28.svg';
import { Button } from '../../components/Button/Button';
import { ChipGroup } from '../../components/Chip/Chip';
import { TextArea } from '../../components/Form/Form';
import { SubHeader } from '../../components/Header/SubHeader';
import { MaskIcon } from '../../components/Icon/MaskIcon';
import { useFlow } from '../../data/flows';
import { HOME_PATH } from '../Home/HomeScreen';
import { FooterBar, Screen } from '../../layout/Screen';
import styles from './Review.module.css';

const SCORE_TEXT = ['', '별로예요', '아쉬워요', '보통이에요', '좋아요!', '정말 최고예요!'];
const QUESTIONS = [
  { q: '시간 약속은 어땠나요?', items: ['늦었어요', '딱 맞췄어요', '일찍 왔어요'], init: 1 },
  { q: '물건 상태는 설명과 같았나요?', items: ['달라요', '비슷해요', '똑같아요'], init: 2 },
  { q: '대화 매너는 어땠나요?', items: ['아쉬워요', '괜찮아요', '친절해요'], init: 2 },
];

const RENTAL_TARGETS: Record<string, string> = {
  u1: '체육대생 · C타입 노트북 충전기 (65W)',
  u2: '미술대생 · USB-C to HDMI 젠더',
};

/** 거래 후기 작성 (2536:1269) */
export function ReviewScreen() {
  const navigate = useNavigate();
  const { setDeal } = useFlow();
  // ?from=u1: 급구 대여(정산 완료)에서 온 후기. 없으면 계산기 직거래 후기
  const [params] = useSearchParams();
  const from = params.get('from');
  const rental = from ? RENTAL_TARGETS[from] : undefined;
  const [score, setScore] = useState(5);
  const [answers, setAnswers] = useState(QUESTIONS.map((q) => q.init));
  const [text, setText] = useState('상태 정말 좋아요! 설명도 친절하셨어요.');

  return (
    <Screen
      header={<SubHeader title="거래 후기" />}
      footer={
        <FooterBar>
          <Button
            variant="alternative"
            size="large"
            label="후기 보내기"
            showIcon={false}
            onClick={() => {
              // 급구 대여 후기는 보내고 나면 홈으로 돌아갑니다
              if (rental) {
                navigate(HOME_PATH, { replace: true });
                return;
              }
              setDeal({ reviewed: true });
              navigate('/chat/room/done', { replace: true });
            }}
          />
        </FooterBar>
      }
    >
      <div className={styles.body}>
        <div className={styles.head}>
          {rental ? null : <img src={calculator} alt="" className={styles.thumb} />}
          <div className={styles.rating}>
            <p className={`${styles.tertiary} Caption-Regular-Default`}>{rental ?? '공과대생 · 공학용 계산기 카시오 정품'}</p>
            <div className={styles.stars} role="radiogroup" aria-label="별점">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className={`${styles.star} ${n <= score ? styles.filled : ''} radio-option`}>
                  <input type="radio" name="score" className="visually-hidden" checked={score === n} onChange={() => setScore(n)} aria-label={`${n}점`} />
                  <MaskIcon src={star28} width="var(--size-star)" />
                </label>
              ))}
            </div>
            <p className="Body-Strong-Large" aria-live="polite">
              {SCORE_TEXT[score]}
            </p>
          </div>
        </div>
        <div className={styles.questions}>
          {QUESTIONS.map((q, i) => (
            <div key={q.q} className={styles.question}>
              <p className="Body-Strong-Large">{q.q}</p>
              <ChipGroup items={q.items} selected={answers[i]} onSelect={(v) => setAnswers(answers.map((a, j) => (j === i ? v : a)))} label={q.q} className={styles.chips} />
            </div>
          ))}
          <TextArea label="자세한 후기를 남겨 주세요 (선택)" value={text} onChange={setText} />
        </div>
      </div>
    </Screen>
  );
}
