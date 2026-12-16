import { useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../../components/Button/Button';
import { ChipGroup } from '../../components/Chip/Chip';
import { PhotoUploader, SelectField, TextArea, TextField } from '../../components/Form/Form';
import { Field } from '../../components/Form/Form';
import { SubHeader } from '../../components/Header/SubHeader';
import { Divider, InfoList, InfoRow, Notice, ProductRow, StatusTag, SuccessMark, SummaryCard } from '../../components/Info/Info';
import { CONDITIONS, DEAL_METHOD_LABEL, METHODS, SELL_CATEGORIES, digits, useFlow, won } from '../../data/flows';
import { FooterBar, Screen } from '../../layout/Screen';
import styles from './Sell.module.css';

/** 판매하기 · 글 쓰기 (2573:3529) */
export function SellWriteScreen() {
  const navigate = useNavigate();
  const { sell, setSell } = useFlow();
  const fileRef = useRef<HTMLInputElement>(null);
  const [tried, setTried] = useState(false);
  const titleError = tried && !sell.title.trim() ? '제목을 적어 주세요' : undefined;

  const onFiles = (files: FileList | null) => {
    if (!files) return;
    const added = Array.from(files)
      .slice(0, 10 - sell.photos.length)
      .map((f) => ({ src: URL.createObjectURL(f), alt: f.name }));
    setSell({ photos: [...sell.photos, ...added] });
  };

  const next = () => {
    setTried(true);
    if (sell.title.trim()) navigate('/sell/price');
  };

  return (
    <Screen
      header={<SubHeader title="판매하기" backTo="/" />}
      footer={
        <FooterBar>
          <Button variant="alternative" size="large" label="다음" showIcon={false} onClick={next} />
        </FooterBar>
      }
    >
      <div className={styles.form}>
        <PhotoUploader
          photos={sell.photos}
          onAdd={() => fileRef.current?.click()}
          onRemove={(i) => setSell({ photos: sell.photos.filter((_, j) => j !== i) })}
        />
        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => onFiles(e.target.files)} />
        <TextField label="제목" value={sell.title} placeholder="물건 이름을 적어 주세요" onChange={(e) => setSell({ title: e.target.value })} error={titleError} />
        <SelectField label="카테고리" value={sell.category} options={SELL_CATEGORIES} onChange={(v) => setSell({ category: v })} />
        <Field label="물건 상태">
          <ChipGroup items={CONDITIONS} selected={sell.condition} onSelect={(i) => setSell({ condition: i })} label="물건 상태" className={styles.chips} />
        </Field>
        <TextArea label="설명" value={sell.description} onChange={(v) => setSell({ description: v })} />
      </div>
    </Screen>
  );
}

/** 판매하기 · 가격 (2573:3637) */
export function SellPriceScreen() {
  const navigate = useNavigate();
  const { sell, setSell } = useFlow();
  const price = Number(sell.price || 0);
  const original = Number(sell.original || 0);
  const percent = original > price && price > 0 ? Math.round(((original - price) / original) * 100) : 0;

  return (
    <Screen
      header={<SubHeader title="판매하기" backTo="/sell" />}
      footer={
        <FooterBar>
          <Button variant="alternative" size="large" label="등록하기" showIcon={false} disabled={!price} onClick={() => navigate('/sell/done')} />
        </FooterBar>
      }
    >
      <div className={styles.form}>
        <TextField label="판매 가격" inputMode="numeric" suffix="원" value={price ? price.toLocaleString('ko-KR') : ''} placeholder="0" onChange={(e) => setSell({ price: digits(e.target.value) })} />
        <TextField label="새 제품 가격 (정가)" inputMode="numeric" suffix="원" value={original ? original.toLocaleString('ko-KR') : ''} placeholder="0" onChange={(e) => setSell({ original: digits(e.target.value) })} />
        <div className={styles.preview}>
          <p className={`${styles.previewLabel} Caption-Regular-Default`}>구매자에게 이렇게 보여요</p>
          <p className={styles.previewPrice}>
            {percent ? <span className={`${styles.percent} Price-Strong-XLarge`}>{percent}%</span> : null}
            <span className="Price-Strong-XLarge">{won(price)}</span>
            {original ? (
              <s className={`${styles.strike} Caption-Regular-Default`}>
                정가 {won(original)}
              </s>
            ) : null}
          </p>
        </div>
        <Notice icon>비슷한 전공책은 보통 5,000 ~ 9,000원에 거래돼요.</Notice>
        <Field label="결제 방식">
          <ChipGroup items={METHODS} selected={sell.method} onSelect={(i) => setSell({ method: i })} label="결제 방식" className={styles.chips} />
        </Field>
      </div>
    </Screen>
  );
}

/** 판매하기 · 등록 완료 (2573:3738) */
export function SellDoneScreen() {
  const navigate = useNavigate();
  const { sell, resetSell } = useFlow();
  const price = Number(sell.price || 0);
  const original = Number(sell.original || 0);
  const saved = original > price ? original - price : 0;
  const percent = saved ? Math.round((saved / original) * 100) : 0;

  return (
    <Screen
      tone="gray"
      header={<SubHeader title="등록 완료" noBack />}
      footer={
        <FooterBar>
          <Button
            variant="outlined"
            size="large"
            label="홈으로"
            showIcon={false}
            onClick={() => {
              resetSell();
              navigate('/');
            }}
          />
          <Button variant="main" size="large" label="내 글 보기" showIcon={false} onClick={() => navigate('/item/mine')} />
        </FooterBar>
      }
    >
      <div className={styles.done}>
        <SuccessMark />
        <div className={styles.message}>
          <h2 className="Heading-Page-Default">판매 글을 올렸어요</h2>
          <p className={`${styles.sub} Body-Medium-Default`}>채팅이 오면 바로 알려드릴게요.</p>
        </div>
        <SummaryCard>
          <ProductRow image={sell.photos[0]?.src ?? ''} title={sell.title} price={won(price)} status={<StatusTag label="판매중" />} />
          <Divider />
          <InfoList>
            <InfoRow label="카테고리">{sell.category}</InfoRow>
            <InfoRow label="물건 상태">{CONDITIONS[sell.condition]}</InfoRow>
            <InfoRow label="거래 방식">{DEAL_METHOD_LABEL}</InfoRow>
            {saved ? (
              <InfoRow label="새것 대비">
                <strong className={styles.saved}>{percent}% 절약</strong> ({won(saved)})
              </InfoRow>
            ) : null}
          </InfoList>
        </SummaryCard>
      </div>
    </Screen>
  );
}
