import styles from './ProductCard.module.css';

export function SkeletonCard() {
  return (
    <div className={`${styles.card} fade-in`}>
      <div className={`${styles.imageWrapper} skeleton-loader`} />
      <div className={styles.content}>
        <div className={`${styles.skeletonTitle} skeleton-loader`} />
        <div className={styles.details}>
          <div className={`${styles.skeletonPrice} skeleton-loader`} />
          <div className={`${styles.skeletonStock} skeleton-loader`} />
        </div>
        <div className={`${styles.skeletonButton} skeleton-loader`} />
      </div>
    </div>
  );
}
