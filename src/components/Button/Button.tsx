import type { ButtonHTMLAttributes, ReactNode } from 'react';
import chevronRight from '../../assets/icons/chevron-right-12.svg';
import styles from './Button.module.css';

/** Button 계약(contracts/Button.contract.md) 2장의 허용 값만 받습니다. */
export type ButtonType = 'main' | 'alternative' | 'outlined' | 'text' | 'danger';
export type ButtonSize = 'medium' | 'large';

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'children'> & {
  /** Main Action · Alternative Action · Outlined · Text · Danger */
  variant?: ButtonType;
  size?: ButtonSize;
  label: string;
  showIcon?: boolean;
  /** 12×12 아이콘만. 기본은 Icon/Chevron Right */
  icon?: ReactNode;
  htmlType?: 'button' | 'submit';
};

export function Button({
  variant = 'main',
  size = 'medium',
  label,
  showIcon = true,
  icon,
  htmlType = 'button',
  className,
  ...rest
}: Props) {
  // 라벨 글자: Medium = Label/Strong/Small, Large = Label/Strong/Default (계약 3-1)
  const typo = size === 'large' ? 'Label-Strong-Default' : 'Label-Strong-Small';
  const classes = [styles.button, styles[variant], styles[size], typo, className].filter(Boolean).join(' ');
  return (
    <button type={htmlType} className={classes} {...rest}>
      <span className={styles.label}>{label}</span>
      {showIcon && (
        <span className={styles.icon} aria-hidden="true">
          {icon ?? <ChevronIcon />}
        </span>
      )}
    </button>
  );
}

/** Icon/Chevron Right (12×12). 글자색을 따르도록 마스크로 칠합니다. */
function ChevronIcon() {
  return <span className={styles.chevron} style={{ maskImage: `url("${chevronRight}")`, WebkitMaskImage: `url("${chevronRight}")` }} />;
}
