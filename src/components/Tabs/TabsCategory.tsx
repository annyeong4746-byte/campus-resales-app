import { useDragScroll } from '../../hooks/useDragScroll';
import styles from './TabsCategory.module.css';

type Props = {
  items: string[];
  selected: number;
  onSelect: (index: number) => void;
  className?: string;
};

/**
 * Tabs/Category (2239:1269) + Tab/Category (2218:1198)
 * 선택 탭: 진한 글자 + 아래 2px 선. 넘치는 탭은 가로 스크롤.
 */
export function TabsCategory({ items, selected, onSelect, className }: Props) {
  const rowRef = useDragScroll<HTMLDivElement>();
  return (
    <div ref={rowRef} role="tablist" aria-label="카테고리" className={[styles.tabs, className].filter(Boolean).join(' ')}>
      {items.map((label, i) => {
        const isSelected = i === selected;
        return (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={isSelected}
            className={`${styles.tab} ${isSelected ? styles.selected : ''} Body-Medium-Default`}
            onClick={() => onSelect(i)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
