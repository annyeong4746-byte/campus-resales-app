import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import calculator from '../../assets/images/product-calculator.jpg';
import kakao from '../../assets/images/pay-kakao.png';
import naver from '../../assets/images/pay-naver.png';
import toss from '../../assets/images/pay-toss.png';
import chatSmall from '../../assets/icons/chat-small-16.svg';
import check16Brand from '../../assets/icons/check-16-brand.svg';
import check16 from '../../assets/icons/check-16-white.svg';
import meet14 from '../../assets/icons/meet-14.svg';
import shield18 from '../../assets/icons/shield-18.svg';
import { Button } from '../../components/Button/Button';
import { SubHeader } from '../../components/Header/SubHeader';
import { Divider, InfoList, InfoRow, Notice, ProductRow, SuccessMark } from '../../components/Info/Info';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { useFlow } from '../../data/flows';
import { findProduct } from '../../data/home';
import { FooterBar, Screen } from '../../layout/Screen';
import styles from './Buy.module.css';

const METHODS = [
  { name: '토스페이', logo: toss, crop: styles.cropToss },
  { name: '카카오페이', logo: kakao, crop: styles.cropKakao },
  { name: '네이버페이', logo: naver, crop: styles.cropNaver },
  { name: '계좌이체' },
] as const;

/** 기본 상품: Figma 결제 화면 글 그대로 (공학용 계산기) */
const DEFAULT_ITEM = { title: '공학용 계산기 카시오 정품', image: calculator, price: '12,000원' };

/** 주소의 ?item=상품번호 로 결제할 상품을 찾습니다. 못 찾으면 계산기를 보여 줍니다 */
function useBuyItem() {
  const [params] = useSearchParams();
  const id = params.get('item') ?? '';
  const found = findProduct(id);
  // p3(홈 카드)는 제목이 잘려 있어 상품 상세와 똑같이 계산기 원래 글을 씁니다
  const item = !found || id === 'p3' || id === 'l5' ? DEFAULT_ITEM : { title: found.title, image: found.image, price: found.price };
  return { id, ...item };
}

/** 바로 구매하기 · 결제 (2345:1802). 데모라 실제 결제는 일어나지 않습니다 */
export function BuyScreen() {
  const navigate = useNavigate();
  const { deal, setDeal } = useFlow();
  const [method, setMethod] = useState(0);
  const [agreed, setAgreed] = useState(true);
  const item = useBuyItem();

  return (
    <Screen
      header={
        <>
          <SubHeader title="구매하기" />
          <div className={styles.productBar}>
            <ProductRow image={item.image} title={item.title} price={item.price} />
          </div>
        </>
      }
      footer={
        <FooterBar>
          <Button
            variant="alternative"
            size="large"
            label={`${item.price} 결제하기`}
            showIcon={false}
            disabled={!agreed}
            onClick={() => {
              setDeal({ paid: true, payMethod: METHODS[method].name });
              navigate(`/buy/done?item=${item.id}`);
            }}
          />
        </FooterBar>
      }
    >
      <div className={styles.gap} />
      <section className={styles.section} aria-labelledby="pay-method">
        <SectionHeader id="pay-method" title="결제 수단" />
        <div className={styles.payGrid} role="radiogroup" aria-labelledby="pay-method">
          {METHODS.map((m, i) => (
            <label key={m.name} className={`${styles.tile} ${method === i ? styles.tileSelected : ''} radio-option`}>
              <input type="radio" name="pay-method" className="visually-hidden" checked={method === i} onChange={() => setMethod(i)} />
              {'logo' in m ? (
                <>
                  <span className={styles.logoBox}>
                    <img src={m.logo} alt="" className={`${styles.logo} ${m.crop}`} />
                  </span>
                  <span className={`${styles.tileLabel} Body-Medium-Small`}>{m.name}</span>
                </>
              ) : (
                <span className="Body-Medium-Default">{m.name}</span>
              )}
            </label>
          ))}
        </div>
      </section>
      <div className={styles.gap} />
      <section className={styles.section} aria-labelledby="pay-amount">
        <SectionHeader id="pay-amount" title="결제 금액" />
        <div className={styles.summary}>
          <InfoList>
            <InfoRow label="상품 금액" tone="secondary">
              {item.price}
            </InfoRow>
            <InfoRow label="거래 방식" tone="secondary">
              캠퍼스 직거래 · {deal.place}
            </InfoRow>
            <InfoRow label="수수료" tone="secondary">
              0원
            </InfoRow>
          </InfoList>
          <Divider className={styles.strongLine} />
          <div className={styles.total}>
            <span className="Label-Strong-Default">총 결제 금액</span>
            <span className="Price-Strong-XLarge">{item.price}</span>
          </div>
        </div>
      </section>
      <div className={styles.agreement}>
        <Notice>결제 금액은 직거래 후 구매 확정을 누르면 판매자에게 전달돼요. 확정 전까지는 안전하게 보관돼요.</Notice>
        <label className={styles.checkbox}>
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="visually-hidden" />
          <span className={`${styles.box} ${agreed ? styles.boxChecked : ''}`} aria-hidden="true">
            {agreed ? <img src={check16} alt="" /> : null}
          </span>
          <span className="Body-Medium-Default">주문 내용을 확인했고 결제에 동의합니다</span>
        </label>
      </div>
    </Screen>
  );
}

/** 결제 완료 · 영수증형 (2520:2765) */
export function BuyDoneScreen() {
  const navigate = useNavigate();
  const { deal } = useFlow();
  const item = useBuyItem();
  const steps = [
    { icon: chatSmall, title: '지금', text: '채팅에서 만날 시간·장소를 확인해요', now: true },
    { icon: meet14, title: `${deal.date} ${deal.time}`, text: `${deal.place}에서 물건을 직접 확인해요` },
    { icon: check16Brand, title: '구매 확정', text: `확정하면 ${item.price}이 판매자에게 전달돼요` },
  ];
  return (
    <Screen
      header={<SubHeader title="결제 완료" noBack />}
      footer={
        <FooterBar className={styles.doneBar}>
          <Button variant="outlined" size="large" label="거래 내역 보기" showIcon={false} onClick={() => navigate('/my')} />
          <Button variant="main" size="large" label="채팅방으로 가기" showIcon={false} onClick={() => navigate('/chat/room/paid')} />
        </FooterBar>
      }
    >
      <div className={styles.doneBody}>
        <span className={styles.glow}>
          <SuccessMark />
        </span>
        <h2 className="Heading-Page-Default">결제가 완료됐어요</h2>
        <section className={styles.receipt} aria-label="영수증">
          <div className={styles.receiptHead}>
            <div className={styles.receiptTitle}>
              <p className={`${styles.tertiary} Caption-Regular-Default`}>구매한 상품</p>
              <p className="Heading-Section-Default">{item.title}</p>
            </div>
            <img src={item.image} alt="" className={styles.receiptThumb} />
          </div>
          <Divider className={styles.strongLine} />
          <InfoList className={styles.receiptRows}>
            <InfoRow label="결제 수단" tone="secondary">
              {deal.payMethod}
            </InfoRow>
            <InfoRow label="거래 약속" tone="secondary">
              {deal.date} {deal.time}
            </InfoRow>
            <InfoRow label="거래 장소" tone="secondary">
              {deal.place}
            </InfoRow>
          </InfoList>
          <Divider className={styles.strongLine} />
          <div className={styles.receiptTotal}>
            <span className="Body-Strong-Large">결제 금액</span>
            <span className="Price-Strong-XLarge">{item.price}</span>
          </div>
          <p className={`${styles.safety} Caption-Regular-Default`}>
            <img src={shield18} alt="" className={styles.shield} />
            구매 확정 전까지 결제 금액은 안전하게 보관돼요
          </p>
        </section>
        <section className={styles.next} aria-labelledby="next-steps">
          <h3 id="next-steps" className="Label-Strong-Default">
            이제 이렇게 진행돼요
          </h3>
          <ol className={styles.timeline}>
            {steps.map((s) => (
              <li key={s.title} className={styles.step}>
                <span className={`${styles.dot} ${s.now ? styles.dotNow : ''}`} aria-hidden="true">
                  <img src={s.icon} alt="" />
                </span>
                <span className={styles.stepText}>
                  <span className={`${s.now ? styles.stepNow : styles.stepLater} Label-Strong-Default`}>{s.title}</span>
                  <span className={`${s.now ? styles.stepNowSub : styles.tertiary} Caption-Regular-Default`}>{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Screen>
  );
}
