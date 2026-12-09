import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import close24 from '../../assets/icons/close-24.svg';
import { Button } from '../Button/Button';
import styles from './Overlay.module.css';

/** 열려 있는 동안 Esc로 닫고, 처음에 창 안으로 초점을 옮기고, 닫히면 원래 자리로 돌려줍니다 */
function useModal(onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      before?.focus?.();
    };
    // 열릴 때 한 번만
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

/** BottomSheet (2350:1895): 아래에서 올라오는 패널. 손잡이 · 제목 · 닫기 · 내용 · 아래 버튼 */
export function BottomSheet({ title, onClose, footer, children }: { title: string; onClose: () => void; footer?: ReactNode; children: ReactNode }) {
  const titleId = useId();
  const ref = useModal(onClose);
  return (
    <div className={styles.layer}>
      <div className={styles.scrimSheet} aria-hidden="true" onClick={onClose} />
      <dialog open ref={ref} aria-modal="true" aria-labelledby={titleId} tabIndex={-1} className={`${styles.native} ${styles.sheet}`}>
        <div className={styles.handleArea} aria-hidden="true">
          <span className={styles.handle} />
        </div>
        <div className={styles.titleArea}>
          <h2 id={titleId} className="Heading-Section-Default">
            {title}
          </h2>
          <button type="button" className={styles.close} aria-label="닫기" onClick={onClose}>
            <img src={close24} alt="" />
          </button>
        </div>
        <div className={styles.sheetContent}>{children}</div>
        {footer ? <div className={styles.sheetFooter}>{footer}</div> : null}
      </dialog>
    </div>
  );
}

/** Dialog (2533:2810): 되돌릴 수 없는 행동 전에 묻는 가운데 창 */
export function Dialog({
  title,
  description,
  cancelLabel = '돌아가기',
  confirmLabel,
  danger,
  onCancel,
  onConfirm,
}: {
  title: string;
  description: ReactNode;
  cancelLabel?: string;
  confirmLabel: string;
  danger?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const titleId = useId();
  const descId = useId();
  const ref = useModal(onCancel);
  return (
    <div className={styles.layer}>
      <div className={styles.scrimDialog} aria-hidden="true" onClick={onCancel} />
      <dialog open ref={ref} role="alertdialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descId} tabIndex={-1} className={`${styles.native} ${styles.dialog}`}>
        <h2 id={titleId} className={`${styles.dialogTitle} Heading-Section-Default`}>
          {title}
        </h2>
        <p id={descId} className={`${styles.dialogText} Body-Medium-Default`}>
          {description}
        </p>
        <div className={styles.dialogActions}>
          <Button variant="outlined" size="large" label={cancelLabel} showIcon={false} onClick={onCancel} />
          <Button variant={danger ? 'danger' : 'main'} size="large" label={confirmLabel} showIcon={false} onClick={onConfirm} />
        </div>
      </dialog>
    </div>
  );
}

/** 잠깐 떴다 사라지는 알림 문구 (아래 버튼 줄 바로 위) */
export function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  return (
    <output className={`${styles.toast} Body-Medium-Small`} onAnimationEnd={onDone}>
      {message}
    </output>
  );
}
