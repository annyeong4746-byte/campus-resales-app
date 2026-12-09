/**
 * 홈 화면 가짜 데이터. 글자는 Figma 홈(2241:1248) 그대로입니다.
 * 매물 사진은 무료 사진(Unsplash · Pexels)입니다. 출처 · 라이선스: docs/ai-workflow/reports/14-무료사진-교체.md
 */
import calculus from '../assets/images/product-calculus.jpg';
import ipad from '../assets/images/product-ipad.jpg';
import calculator from '../assets/images/product-calculator.jpg';
import livingSet from '../assets/images/product-living-set.jpg';
import labcoat from '../assets/images/product-labcoat.jpg';
import ledStand from '../assets/images/product-led-stand.jpg';
import airpods from '../assets/images/product-airpods.jpg';
import kettle from '../assets/images/product-kettle.jpg';

export type UrgentRequest = {
  id: string;
  author: string;
  timeLeft: string;
  title: string;
  amount: string;
};

export type ProductSmall = {
  id: string;
  title: string;
  image: string;
  discount: string;
  originalPrice: string;
  price: string;
  meta: string;
  /** Figma에서 사진 위쪽을 맞춰 자른 경우 */
  imageTop?: boolean;
};

export type ProductLarge = {
  id: string;
  title: string;
  image: string;
  price: string;
  meta: string;
  likes: number;
  chats?: number;
  imageTop?: boolean;
};

export const urgentRequests: UrgentRequest[] = [
  { id: 'u1', author: '체육대생 · 3분 전', timeLeft: '30분 남음', title: 'C타입 충전기 오늘 하루만 빌려주실 분! 급해요ㅠㅠ', amount: '5,000원' },
  { id: 'u2', author: '미술대생 · 2분 전', timeLeft: '15분 남음', title: '3시 발표인데 맥북 HDMI 젠더 급하게 빌려주실 분!', amount: '10,000원' },
];

export const categories = ['전체', '전공·도서', '디지털·IT', '자취·생활', '가구·가전', '티켓·쿠폰', '급처분'];

export const bargains: ProductSmall[] = [
  { id: 'p1', title: '미적분학 개론 8판매 합니다', image: calculus, discount: '84% 절약', originalPrice: '정가 38,000원', price: '6,000원', meta: '공과대생 · 20분 전' },
  { id: 'p2', title: '아이패드 에어 5세대', image: ipad, discount: '48% 절약', originalPrice: '정가 920,000원', price: '480,000원', meta: '경영대생 · 1시간 전' },
  { id: 'p3', title: '공학용 계산기 카시', image: calculator, discount: '64% 절약', originalPrice: '정가 33,300원', price: '12,000원', meta: '공과대생 · 50분 전' },
  { id: 'p4', title: '자취 필수템 일괄 처', image: livingSet, discount: '77% 절약', originalPrice: '정가 44,200원', price: '10,000원', meta: '미술대생 · 3일 전', imageTop: true },
];

export const recommended: ProductLarge[] = [
  { id: 'r1', title: '화학과 실험복 L사이즈', image: labcoat, price: '10,000원', meta: '공과대 23 · 11시간 전', likes: 8, chats: 1 },
  { id: 'r2', title: '무선 LED 스탠드 조명', image: ledStand, price: '15,000원', meta: '문과대 24 · 1일 전', likes: 2, chats: 1 },
  { id: 'r3', title: '에어팟 프로 2세대 판매 합니다', image: airpods, price: '200,000원', meta: '경영대 22 · 2일 전', likes: 1 },
  { id: 'r4', title: '일렉트로맨 미니 전기포트 1L', image: kettle, price: '8,000원', meta: '상경대 21 · 3시간 전', likes: 8, chats: 1, imageTop: true },
];
