import { useState } from 'react';
import fill16 from '../../assets/icons/heart-fill-16.svg';
import solid16 from '../../assets/icons/heart-solid-16.svg';
import stroke16 from '../../assets/icons/heart-stroke-16.svg';
import fill22 from '../../assets/icons/heart-fill-22.svg';
import solid22 from '../../assets/icons/heart-solid-22.svg';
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
 * 찜하면 안쪽과 테두리를 빨강으로 바꿉니다 (보고 18, 사용자 요청. 이전 07 A9의 흰색 채움을 바꿈).
 */
export function HeartToggle({ size, itemName, className }: Props) {
  const [liked, setLiked] = useState(false);
  const fill = size === 'small' ? fill16 : fill22;
  const stroke = size === 'small' ? stroke16 : stroke22;
  // 찜한 하트는 20% 채움이 아니라 꽉 채움 (같은 모양, 불투명도만 뺀 그림)
  const solid = size === 'small' ? solid16 : solid22;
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
      {liked ? (
        <>
          <MaskIcon src={solid} width="100%" className={styles.liked} />
          <MaskIcon src={stroke} width="100%" className={styles.liked} />
        </>
      ) : (
        <>
          <img src={fill} alt="" className={styles.layer} />
          <img src={stroke} alt="" className={styles.layer} />
        </>
      )}
    </button>
  );
}
