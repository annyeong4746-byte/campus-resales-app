import { useState } from 'react';
import fill16 from '../../assets/icons/heart-fill-16.svg';
import stroke16 from '../../assets/icons/heart-stroke-16.svg';
import fill22 from '../../assets/icons/heart-fill-22.svg';
import stroke22 from '../../assets/icons/heart-stroke-22.svg';
import { MaskIcon } from '../Icon/MaskIcon';
import styles from './HeartToggle.module.css';

type Props = {
  size: 'small' | 'large';
  itemName: string;
  className?: string;
};

/**
 * 상품 사진 위 찜 하트. Figma의 Heart Fill(20% 채움) + Heart Stroke 두 겹 그대로.
 * 찜하면 채움 모양을 흰색으로 꽉 채웁니다 (07 보고 A9).
 */
export function HeartToggle({ size, itemName, className }: Props) {
  const [liked, setLiked] = useState(false);
  const fill = size === 'small' ? fill16 : fill22;
  const stroke = size === 'small' ? stroke16 : stroke22;
  return (
    <button
      type="button"
      className={[styles.heart, styles[size], className].filter(Boolean).join(' ')}
      aria-pressed={liked}
      aria-label={`${itemName} 찜하기`}
      onClick={(e) => {
        e.stopPropagation();
        setLiked((v) => !v);
      }}
    >
      <img src={fill} alt="" className={styles.layer} />
      {liked && <MaskIcon src={fill} width="100%" className={styles.liked} />}
      <img src={stroke} alt="" className={styles.layer} />
    </button>
  );
}
