import styles from './Chip.module.css';

type Props = {
  label: string;
  selected: boolean;
  onClick: () => void;
  disabled?: boolean;
};

/** Chip (2350:1841): 짧은 값을 고르는 알약형 선택지. Default · Selected */
export function Chip({ label, selected, onClick, disabled }: Props) {
  return (
    <button
      type="button"
      className={`${styles.chip} ${selected ? styles.selected : ''} Label-Strong-Small`}
      aria-pressed={selected}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}

type GroupProps = {
  items: readonly string[];
  selected: number;
  onSelect: (i: number) => void;
  label: string;
  className?: string;
};

/** 칩 여러 개 중 하나 고르기 (필터 · 날짜 · 시간 · 상태) */
export function ChipGroup({ items, selected, onSelect, label, className }: GroupProps) {
  return (
    <fieldset className={[styles.group, className].filter(Boolean).join(' ')}>
      <legend className="visually-hidden">{label}</legend>
      {items.map((item, i) => (
        <Chip key={item} label={item} selected={i === selected} onClick={() => onSelect(i)} />
      ))}
    </fieldset>
  );
}

type DepositItem = { range: string; amount: string };

/** Chip/Deposit (3421:5833): 급구 빌려주기 보증금 칩. 위 Range, 아래 '보증금' + Amount. Default · Selected(네이비) */
export function DepositChip({ range, amount, selected, onClick }: DepositItem & { selected: boolean; onClick: () => void }) {
  return (
    <button type="button" className={`${styles.deposit} ${selected ? styles.depositSelected : ''}`} aria-pressed={selected} onClick={onClick}>
      <span className="Label-Strong-Default">{range}</span>
      <span className={styles.depositAmount}>
        <span className={`${styles.depositLabel} Body-Medium-Small`}>보증금</span>
        <span className="Label-Strong-Small">{amount}</span>
      </span>
    </button>
  );
}

/** 보증금 칩 3칸 (폭 균등, 사이 8) */
export function DepositChipGroup({ items, selected, onSelect, label }: { items: readonly DepositItem[]; selected: number; onSelect: (i: number) => void; label: string }) {
  return (
    <fieldset className={styles.depositGroup}>
      <legend className="visually-hidden">{label}</legend>
      {items.map((item, i) => (
        <DepositChip key={item.range} range={item.range} amount={item.amount} selected={i === selected} onClick={() => onSelect(i)} />
      ))}
    </fieldset>
  );
}
