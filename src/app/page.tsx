'use client';

import { useState } from 'react';
import styles from './page.module.css';
import { ProductCard } from '../components/ProductCard';

const mockProducts = [
  {
    id: '1',
    title: 'Camaro Clássico 69',
    price: 149.90,
    stock: 5,
    image: '/mini_red_car_1787160196134.jpg'
  },
  {
    id: '2',
    title: 'Plymouth Superbird Neon',
    price: 299.00,
    stock: 2,
    image: '/mini_blue_car_1787160205658.jpg'
  },
  {
    id: '3',
    title: 'Chevy Truck Vintage',
    price: 189.50,
    stock: 0,
    image: '/mini_yellow_truck_1787160213752.jpg'
  }
];

export default function Home() {
  const [cart, setCart] = useState<string[]>([]);

  const handleReserve = (id: string) => {
    setCart(prev => [...prev, id]);
  };

  return (
    <main className={`${styles.main} fade-in`}>
      <header className={styles.header}>
        <h1 className={styles.title}>HotWheels Collection</h1>
        <button className={styles.cartButton}>
          Reserva
          {cart.length > 0 && <span className={styles.cartBadge}>{cart.length}</span>}
        </button>
      </header>

      <div className={styles.grid}>
        {mockProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            price={product.price}
            stock={product.stock}
            image={product.image}
            onReserve={handleReserve}
          />
        ))}
      </div>
    </main>
  );
}
