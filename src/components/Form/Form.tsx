import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import chevron12 from '../../assets/icons/chevron-down-12.svg';
import plus20 from '../../assets/icons/plus-20.svg';
import styles from './Form.module.css';

/** 라벨(Label/Strong/Default) + 내용, 간격 8 */
export function Field({ label, htmlFor, children, className }: { label: string; htmlFor?: string; children: ReactNode; className?: string }) {
  return (
    <div className={[styles.field, className].filter(Boolean).join(' ')}>
      {htmlFor ? (
        <label htmlFor={htmlFor} className={`${styles.label} Label-Strong-Default`}>
          {label}
        </label>
      ) : (
        <p className={`${styles.label} Label-Strong-Default`}>{label}</p>
      )}
      {children}
    </div>
  );
}

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> & {
  label: string;
  /** 숫자 뒤 '원' 같은 단위 */
  suffix?: string;
  /** 칸 안 오른쪽 작은 버튼 (Input Type=WithButton, 예: 다시 받기) */
  action?: ReactNode;
  error?: string;
};

/** Input Type=Single (2267:1520): 라벨 + 48 높이 입력칸. 누르면 테두리 진하게 */
export function TextField({ label, suffix, action, error, ...rest }: TextFieldProps) {
  const id = useId();
  return (
    <Field label={label} htmlFor={id}>
      <div className={`${styles.box} ${error ? styles.boxError : ''} ${action ? styles.withAction : ''}`}>
        <input id={id} className={`${styles.input} Body-Medium-Default`} aria-invalid={error ? true : undefined} {...rest} />
        {suffix ? <span className={`${styles.suffix} Body-Medium-Default`}>{suffix}</span> : null}
        {action}
      </div>
      {error ? <p className={`${styles.error} Caption-Regular-Default`}>{error}</p> : null}
    </Field>
  );
}

/** Input Type=Multi: 120 높이 + 글자 수 */
export function TextArea({ label, value, onChange, max = 200 }: { label: string; value: string; onChange: (v: string) => void; max?: number }) {
  const id = useId();
  return (
    <Field label={label} htmlFor={id}>
      <div className={`${styles.box} ${styles.multi}`}>
        <textarea id={id} value={value} maxLength={max} onChange={(e) => onChange(e.target.value)} className={`${styles.textarea} Body-Medium-Default`} />
        <span className={`${styles.counter} Caption-Regular-Default`} aria-live="polite">
          {value.length}/{max}
        </span>
      </div>
    </Field>
  );
}

/** Select (2555:3263): 누르면 목록이 열리는 선택 칸 (기기 기본 목록 사용) */
export function SelectField({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <Field label={label} htmlFor={id}>
      <div className={styles.box}>
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${styles.select} Body-Medium-Default`}>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <img src={chevron12} alt="" className={styles.selectChevron} />
      </div>
    </Field>
  );
}

/** Upload/Photo (2564:3299) + 올린 사진 썸네일 72 */
export function PhotoUploader({ photos, max = 10, onAdd, onRemove }: { photos: { src: string; alt: string }[]; max?: number; onAdd: () => void; onRemove: (i: number) => void }) {
  return (
    <div className={styles.photos}>
      <button type="button" className={styles.upload} onClick={onAdd} disabled={photos.length >= max} aria-label={`사진 추가, ${photos.length}장 / 최대 ${max}장`}>
        <img src={plus20} alt="" className={styles.plus} />
        <span className={`${styles.count} Caption-Regular-Default`}>
          {photos.length}/{max}
        </span>
      </button>
      {photos.map((p, i) => (
        <div key={`${p.src}-${i}`} className={styles.thumbWrap}>
          <img src={p.src} alt={p.alt} className={styles.thumb} />
          <button type="button" className={`${styles.remove} Caption-Badge-Tiny`} aria-label={`${p.alt} 사진 빼기`} onClick={() => onRemove(i)}>
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
