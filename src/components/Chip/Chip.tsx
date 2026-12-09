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
