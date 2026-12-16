import type { Day } from '../components/Calendar/Calendar';
/**
 * 여러 화면에 걸친 입력 값 (판매 글 · 대여 신청 · 학교 인증)
 * 서버가 없어서 앱이 켜져 있는 동안만 기억합니다. 새로고침하면 Figma 예시 값으로 돌아갑니다.
 */
import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import calculus from '../assets/images/product-calculus.jpg';

export const SELL_CATEGORIES = ['전공 · 도서', '디지털 · IT', '자취 · 생활', '가구 · 가전', '티켓 · 쿠폰'] as const;
export const CONDITIONS = ['새것 같아요', '깨끗해요', '사용감 있어요'] as const;
/** 결제 방식 (돈을 언제 내나). 만나는 방식은 '캠퍼스 직거래' 하나라서 고르지 않음 (2026-12-17) */
export const METHODS = ['만나서 결제', '앱으로 미리 결제'] as const;
/** 상세 · 등록 완료에 보이는 거래 · 결제 방식 문구 */
export const DEAL_METHOD_LABEL = '캠퍼스 직거래 · 미리 결제 가능';
/** 급구 대여 보증금 (2026-12-15): 빌려주는 사람이 새로 사면 얼마인지 골라 정함. 기본 3~10만 원 */
export const DEPOSITS = [
  { range: '3만 원 미만', amount: 5000 },
  { range: '3~10만 원', amount: 10000 },
  { range: '10만 원 이상', amount: 30000 },
] as const;
export const DEFAULT_DEPOSIT = 1;

export type SellDraft = {
  photos: { src: string; alt: string }[];
  title: string;
  category: string;
  condition: number;
  description: string;
  price: string;
  original: string;
  method: number;
};

const initialSell: SellDraft = {
  photos: [{ src: calculus, alt: '미적분학 책' }],
  title: '미적분학 개론 8판 (솔루션 포함)',
  category: SELL_CATEGORIES[0],
  condition: 1,
  description: '1학년 미적분 수업에서 한 학기 썼어요. 필기 거의 없고 솔루션도 함께 드려요.',
  price: '6000',
  original: '38000',
  method: 1,
};

/** 대여소 신청: 물건 · 시작일 · 끝날 (최대 7일) */
export type RentalDraft = { itemId: string; start: Day; end: Day | null };
export type VerifyDraft = { school: string; email: string; verified: boolean };

type FlowState = {
  sell: SellDraft;
  setSell: (patch: Partial<SellDraft>) => void;
  resetSell: () => void;
  rental: RentalDraft;
  setRental: (patch: Partial<RentalDraft>) => void;
  verify: VerifyDraft;
  setVerify: (patch: Partial<VerifyDraft>) => void;
  /** 거래 진행 상태: 약속을 잡았는지 · 결제했는지 */
  deal: { scheduled: boolean; paid: boolean; confirmed: boolean; reviewed: boolean; date: string; time: string; place: string; payMethod: string };
  setDeal: (patch: Partial<FlowState['deal']>) => void;
  /** 급구 빌려주기에서 고른 보증금 (DEPOSITS 순번) */
  deposit: number;
  setDeposit: (i: number) => void;
};

const FlowContext = createContext<FlowState | null>(null);

export function FlowProvider({ children }: { children: ReactNode }) {
  const [sell, setSellState] = useState(initialSell);
  const [rental, setRentalState] = useState<RentalDraft>({ itemId: 'labcoat', start: { y: 2026, m: 12, d: 9 }, end: { y: 2026, m: 12, d: 11 } });
  const [verify, setVerifyState] = useState<VerifyDraft>({ school: '한국대학교', email: 'gildong', verified: false });
  const [deal, setDealState] = useState({ scheduled: false, paid: false, confirmed: false, reviewed: false, date: '12월 9일 (수)', time: '오후 3:00', place: '공학관 1층 로비', payMethod: '토스페이' });

  const [deposit, setDeposit] = useState(DEFAULT_DEPOSIT);

  const value = useMemo<FlowState>(
    () => ({
      sell,
      setSell: (patch) => setSellState((s) => ({ ...s, ...patch })),
      resetSell: () => setSellState(initialSell),
      rental,
      setRental: (patch) => setRentalState((s) => ({ ...s, ...patch })),
      verify,
      setVerify: (patch) => setVerifyState((s) => ({ ...s, ...patch })),
      deal,
      setDeal: (patch) => setDealState((s) => ({ ...s, ...patch })),
      deposit,
      setDeposit,
    }),
    [sell, rental, verify, deal, deposit],
  );
  return <FlowContext.Provider value={value}>{children}</FlowContext.Provider>;
}

export function useFlow() {
  const ctx = useContext(FlowContext);
  if (!ctx) throw new Error('FlowProvider 안에서만 씁니다');
  return ctx;
}

/** '6000' → '6,000원' */
export function won(value: string | number) {
  const n = typeof value === 'number' ? value : Number(String(value).replace(/[^0-9]/g, ''));
  return `${n.toLocaleString('ko-KR')}원`;
}

/** 숫자만 남김 (입력칸) */
export function digits(value: string) {
  return value.replace(/[^0-9]/g, '').slice(0, 9);
}
