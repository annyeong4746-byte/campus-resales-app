import { Link } from 'react-router';
import type { ProductLarge, ProductSmall } from '../../data/home';
import { HeartToggle } from '../HeartToggle/HeartToggle';
import { MetaCount } from '../Meta/Meta';
import { TagDiscount } from '../Tag/Tag';
import styles from './CardProduct.module.css';

/** Card/ProductSmall (2219:1235): 가로 스크롤 줄의 작은 상품 카드 105 폭 */
export function CardProductSmall({ item }: { item: ProductSmall }) {
  return (
    <article className={styles.small}>
      <div className={styles.smallImageBox}>
        <img src={item.image} alt="" className={`${styles.image} ${item.imageTop ? styles.imageTop : ''}`} />
        <TagDiscount label={item.discount} />
        <HeartToggle size="small" itemName={item.title} />
      </div>
      <div className={styles.smallText}>
        <h3 className={`${styles.ellipsis} ${styles.primary} Body-Medium-Small`}>
          <Link to={`/item/${item.id}`} className={styles.link}>
            {item.title}
          </Link>
        </h3>
        <p className={`${styles.strike} ${styles.tertiary} Caption-Regular-Small`}>
          <span className="visually-hidden">정가</span>
          <s>{item.originalPrice}</s>
        </p>
        <p className={`${styles.primary} Price-Strong-Default`}>{item.price}</p>
        <p className={`${styles.secondary} Caption-Medium-Small`}>{item.meta}</p>
      </div>
    </article>
  );
}

/** Card/ProductLarge (2219:1257): 2열 그리드의 큰 상품 카드 */
export function CardProductLarge({ item }: { item: ProductLarge }) {
  return (
    <article className={styles.large}>
      <div className={styles.largeImageBox}>
        <img src={item.image} alt="" className={`${styles.image} ${item.imageTop ? styles.imageTop : ''}`} />
        <HeartToggle size="large" itemName={item.title} />
      </div>
      <h3 className={`${styles.primary} Body-Medium-Default`}>
        <Link to={`/item/${item.id}`} className={styles.link}>
          {item.title}
        </Link>
      </h3>
      <p className={`${styles.primary} Price-Strong-Large`}>{item.price}</p>
      <div className={styles.largeMetaRow}>
        <p className={`${styles.secondary} ${styles.largeMeta} Body-Medium-Small`}>{item.meta}</p>
        <div className={styles.counts}>
          <MetaCount kind="like" count={item.likes} />
          {item.chats !== undefined && <MetaCount kind="chat" count={item.chats} />}
        </div>
      </div>
    </article>
  );
}
