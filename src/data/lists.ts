/**
 * 탭 화면 목록 데이터 (Figma 글 그대로)
 * 구해요 (2624:3998) · 채팅 목록 (2625:4142) · 마이 (2625:4308)
 * 채팅 썸네일은 Figma 사진 대신 지난번에 바꾼 무료 사진을 씁니다 (보고 14).
 */
import airpods from '../assets/images/product-airpods.jpg';
import calculator from '../assets/images/product-calculator.jpg';
import calculus from '../assets/images/product-calculus.jpg';
import ipad from '../assets/images/product-ipad.jpg';
import labcoat from '../assets/images/product-labcoat.jpg';

export type RequestType = '빌려요' | '사요';

export type RequestItem = {
  id: string;
  type: RequestType;
  urgent: boolean;
  meta: string;
  title: string;
  price: string;
  deadline?: string;
};

/** id = 상세 주소(/urgent/:id). 빌려요는 u*, 사요는 s* */
export const requests: RequestItem[] = [
  { id: 'u2', type: '빌려요', urgent: true, meta: '미술대생 · 12분 전', title: '3시 발표인데 맥북 HDMI 젠더 빌려주실 분', price: '사례 10,000원', deadline: '1시간 48분 남음' },
  { id: 'u1', type: '빌려요', urgent: true, meta: '체육대생 · 4분 전', title: 'C타입 노트북 충전기 오늘 하루만 빌려주실 분! 급해요ㅠㅠ', price: '사례 5,000원', deadline: '1시간 56분 남음' },
  { id: 's1', type: '사요', urgent: true, meta: '체육학과 · 1분 전', title: '오늘 저녁 경기용 축구화 270 사요', price: '희망가 25,000원', deadline: '1시간 59분 남음' },
  { id: 'u4', type: '빌려요', urgent: false, meta: '체육대생 · 30분 전', title: 'C타입 충전기 내일 하루만 빌려주세요', price: '사례 5,000원', deadline: '오늘 23:00까지' },
  { id: 's2', type: '사요', urgent: false, meta: '경영대생 · 1시간 전', title: '공학용 계산기 카시오 FX-570 구해요', price: '희망가 15,000원' },
  { id: 'u5', type: '빌려요', urgent: false, meta: '간호대생 · 2시간 전', title: '실습용 흰 가운 M사이즈 이번 주만 빌려요', price: '사례 8,000원', deadline: '12월 12일까지' },
  { id: 's3', type: '사요', urgent: false, meta: '디자인과 · 어제', title: '토익 RC·LC 교재 세트 사요 (필기 괜찮아요)', price: '희망가 12,000원', deadline: '12월 15일까지' },
];

export type ChatKind = '구매' | '판매' | '대여';

export type ChatItem = {
  id: string;
  name: string;
  time: string;
  last: string;
  unread: number;
  thumb: string;
  thumbAlt: string;
  kind: ChatKind;
  /** 누르면 갈 대화방 */
  to: string;
};

export const chats: ChatItem[] = [
  { id: 'c1', name: '공과대생', time: '오후 3:24', last: '확정 눌렀어요! 내일 3시에 공학관 로비에서 봬요', unread: 0, thumb: calculator, thumbAlt: '공학용 계산기', kind: '구매', to: '/chat/room/confirmed' },
  { id: 'c2', name: '경영대생', time: '오후 2:58', last: '아이패드 에어 아직 판매 중인가요?', unread: 2, thumb: ipad, thumbAlt: '아이패드', kind: '판매', to: '/chat/room' },
  { id: 'c3', name: '화학과 23', time: '어제', last: '실험복 내일 오전에 반납할게요!', unread: 1, thumb: labcoat, thumbAlt: '실험복', kind: '대여', to: '/urgent/u3/chat' },
  { id: 'c4', name: '미술대생', time: '12월 6일', last: '가격 조금만 조정 가능할까요?', unread: 0, thumb: airpods, thumbAlt: '에어팟', kind: '판매', to: '/chat/room' },
  { id: 'c5', name: '간호대생', time: '12월 3일', last: '후기 남겨주셔서 감사해요 :)', unread: 0, thumb: calculus, thumbAlt: '미적분학 책', kind: '구매', to: '/chat/room/done' },
];

export const myStats = [
  { label: '판매', value: 3 },
  { label: '구매', value: 5 },
  { label: '대여', value: 2 },
  { label: '관심', value: 12 },
];

export const myMenus: { title: string; items: { label: string; to?: string }[] }[] = [
  {
    title: '나의 거래',
    items: [{ label: '판매 내역', to: '/products' }, { label: '구매 내역', to: '/products' }, { label: '대여 내역', to: '/rental' }, { label: '관심 목록', to: '/products' }],
  },
  { title: '캠퍼스', items: [{ label: '학교 인증 관리', to: '/verify' }, { label: '캠퍼스 대여소 이용 내역', to: '/rental' }] },
  { title: '설정', items: [{ label: '알림 설정' }, { label: '고객센터' }] },
];
