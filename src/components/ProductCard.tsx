import Image from 'next/image';
import styles from './ProductCard.module.css';
import { useState, useEffect } from 'react';
import { SkeletonCard } from './SkeletonCard';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  stock: number;
  image: string;
  onReserve?: (id: string) => void;
}

export function ProductCard({ id, title, price, stock, image, onReserve }: ProductCardProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <SkeletonCard />;

  const isOutOfStock = stock === 0;

  return (
    <div className={`${styles.card} smooth-hover fade-in`}>
      <div className={styles.imageWrapper}>
        <Image 
          src={image} 
          alt={title} 
          fill 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
          loading="lazy"
        />
        <div className={`${styles.badge} ${isOutOfStock ? styles.outOfStock : styles.inStock}`}>
          {isOutOfStock ? 'Esgotado' : 'Disponível'}
        </div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.details}>
          <span className={styles.price}>
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price)}
          </span>
          <span className={styles.stock}>{stock} em estoque</span>
        </div>
        <button 
          className={styles.button}
          disabled={isOutOfStock}
          onClick={() => onReserve?.(id)}
        >
          {isOutOfStock ? 'Sem Estoque' : 'Reservar'}
        </button>
      </div>
    </div>
  );
}
