import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import calculator from '../../assets/images/product-calculator.jpg';
import chevron16 from '../../assets/icons/chevron-right-16.svg';
import commentSmall from '../../assets/icons/comment-small.svg';
import eyeSmall from '../../assets/icons/eye-small.svg';
import heart24 from '../../assets/icons/heart-24.svg';
import heartSolid from '../../assets/icons/heart-solid-24.svg';
import heartSmall from '../../assets/icons/heart-small-gray.svg';
import share24 from '../../assets/icons/share-24.svg';
import { Avatar } from '../../components/Avatar/Avatar';
import { MaskIcon } from '../../components/Icon/MaskIcon';
import { Button } from '../../components/Button/Button';
import { CardProductSmall } from '../../components/Card/CardProduct';
import { HeaderAction, SubHeader } from '../../components/Header/SubHeader';
import { InfoList, InfoRow } from '../../components/Info/Info';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { bargains, findProduct } from '../../data/home';
import { CONDITIONS, DEAL_METHOD_LABEL, useFlow, won } from '../../data/flows';
import { FooterBar, Screen } from '../../layout/Screen';
import styles from './Deal.module.css';

type Detail = {
  title: string;
  image: string;
  meta: string;
  percent?: string;
  price: string;
  original?: string;
  condition: string;
  method: string;
  place: string;
  description: string[];
};

/** Figma 상품 상세 (2298:1531) 글 그대로 */
const CALCULATOR: Detail = {
  title: '공학용 계산기 카시오 정품',
  image: calculator,
  meta: '공과대생 · 50분 전',
  percent: '64%',
  price: '12,000원',
  original: '정가 33,300원',
  condition: '사용감 적음',
  method: DEAL_METHOD_LABEL,
  place: '공학관 1층 로비 · 학생회관 앞',
  description: [
    '전기전자공학과 1학년 공학수학 수업 때 한 학기 사용했어요.',
    '복소수·행렬·적분 계산 모두 정상 작동하고, 버튼 눌림도 좋아요.',
    '하드 케이스와 설명서 같이 드려요. 시험 기간 전에 필요하신 분 연락 주세요!',
  ],
};

/** 상품 상세 (2298:1531). 홈 · 목록의 다른 카드에서 오면 그 카드의 이름 · 사진 · 가격으로 바꿔 보여 줍니다 */
export function ProductDetailScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { sell } = useFlow();
  const [liked, setLiked] = useState(false);
  const [shared, setShared] = useState(false);

  const detail = resolveDetail(id, sell);
  const mine = id === 'mine';

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: detail.title, url });
      else await navigator.clipboard.writeText(url);
      setShared(true);
    } catch {
      /* 사용자가 공유 창을 닫음 */
    }
  };

  return (
    <Screen
      header={<SubHeader title="상품 상세" action={<HeaderAction icon={share24} label="공유하기" onClick={share} />} />}
      footer={
        mine ? (
          <FooterBar>
            <Button variant="outlined" size="large" label="글 고치기" showIcon={false} onClick={() => navigate('/sell')} />
            <Button variant="main" size="large" label="홈으로" showIcon={false} onClick={() => navigate('/')} />
          </FooterBar>
        ) : (
          <FooterBar className={styles.purchaseBar}>
            <button type="button" className={styles.like} aria-pressed={liked} aria-label={liked ? '찜 취소' : '찜하기'} onClick={() => setLiked(!liked)}>
              {liked ? <MaskIcon src={heartSolid} width="var(--size-icon-24)" className={styles.likeOn} /> : <img src={heart24} alt="" className={styles.likeIcon} />}
            </button>
            <Button variant="outlined" size="large" label="채팅하기" showIcon={false} onClick={() => navigate('/chat/room')} />
            <Button variant="alternative" size="large" label="구매하기" showIcon={false} onClick={() => navigate(`/buy?item=${id ?? ''}`)} />
          </FooterBar>
        )
      }
      overlay={
        shared ? (
          <output className={`${styles.toast} Body-Medium-Small`} onAnimationEnd={() => setShared(false)}>
            링크를 복사했어요
          </output>
        ) : null
      }
    >
      <div className={styles.gallery}>
        <img src={detail.image} alt={detail.title} className={styles.galleryImage} />
        <span className={`${styles.counter} Caption-Medium-Small`}>1 / 1</span>
      </div>
      <section className={styles.pageHeader}>
        <h2 className="Heading-Section-Default">{detail.title}</h2>
        <p className={`${styles.meta} Caption-Regular-Default`}>{detail.meta}</p>
        <p className={styles.priceLine}>
          {detail.percent ? <span className={`${styles.percent} Price-Strong-XLarge`}>{detail.percent}</span> : null}
          <span className="Price-Strong-XLarge">{detail.price}</span>
          {detail.original ? <s className={`${styles.strike} Caption-Regular-Default`}>{detail.original}</s> : null}
        </p>
        <p className={`${styles.stats} Caption-Regular-Default`}>
          <span className={styles.stat}>
            <img src={eyeSmall} alt="조회" className={styles.statIcon} />
            128
          </span>
          <span className={styles.stat}>
            <img src={heartSmall} alt="찜" className={styles.statIcon} />
            {liked ? 13 : 12}
          </span>
          <span className={styles.stat}>
            <img src={commentSmall} alt="채팅" className={styles.statIcon} />4
          </span>
        </p>
      </section>
      <hr className={styles.line} />
      <div className={styles.seller}>
        <Avatar size={40} />
        <div className={styles.sellerText}>
          <p className="Label-Strong-Default">{mine ? '홍길동' : '공과대생'}</p>
          <p className={`${styles.meta} Caption-Regular-Default`}>거래 후기 12 · 응답 빠름</p>
        </div>
        <button type="button" className={`${styles.profileLink} Caption-Regular-Default`}>
          프로필 보기
          <img src={chevron16} alt="" className={styles.chevron16} />
        </button>
      </div>
      <hr className={styles.line} />
      <InfoList className={styles.itemInfo}>
        <InfoRow label="상품 상태" tone="secondary">
          <span className={styles.left}>{detail.condition}</span>
        </InfoRow>
        <InfoRow label="거래 방식" tone="secondary">
          <span className={styles.left}>{detail.method}</span>
        </InfoRow>
        <InfoRow label="거래 장소" tone="secondary">
          <span className={styles.left}>{detail.place}</span>
        </InfoRow>
      </InfoList>
      <div className={`${styles.description} Body-Medium-Default`}>
        {detail.description.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <section aria-labelledby="seller-others">
        <SectionHeader id="seller-others" title="판매자의 다른 매물" to="/products" />
        <div className={styles.others}>
          {bargains.map((item) => (
            <CardProductSmall key={item.id} item={item} />
          ))}
        </div>
      </section>
    </Screen>
  );
}

function resolveDetail(id: string | undefined, sell: ReturnType<typeof useFlow>['sell']): Detail {
  if (id === 'mine') {
    const price = Number(sell.price || 0);
    const original = Number(sell.original || 0);
    return {
      ...CALCULATOR,
      title: sell.title,
      image: sell.photos[0]?.src ?? CALCULATOR.image,
      meta: '홍길동 · 방금 전',
      percent: original > price ? `${Math.round(((original - price) / original) * 100)}%` : undefined,
      price: won(price),
      original: original ? `정가 ${won(original)}` : undefined,
      condition: CONDITIONS[sell.condition],
      method: DEAL_METHOD_LABEL,
      description: [sell.description],
    };
  }
  const found = findProduct(id);
  if (!found || id === 'p3' || id === 'l5') return CALCULATOR;
  return { ...CALCULATOR, title: found.title, image: found.image, price: found.price, percent: undefined, original: undefined, description: ['자세한 설명은 판매자에게 채팅으로 물어보세요.'] };
}
