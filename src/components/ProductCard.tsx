/**
 * ProductCard: poster card
 * Theme-aware: all colors via CSS variables, no hardcoded dark-only values
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  minPrice: number | null;
  hasStock: boolean;
  demoUrl: string | null;
}

export default function ProductCard({ product, minPrice, hasStock }: ProductCardProps) {
  return (
    <Link
      to={`/topup/${product.id}`}
      className="product-card"
      style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none' }}
    >
      {/* Poster image */}
      <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', background: 'var(--bg-2)', flexShrink: 0 }}>
        <img
          src={product.image_url || 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?w=400&auto=format&fit=crop&q=70'}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="product-card__overlay" />

        {/* Stock state */}
        <div style={{ position: 'absolute', top: 8, right: 8 }}>
          <span className={`badge ${hasStock ? 'badge-green' : 'badge-red'}`}>
            {hasStock ? 'In stock' : 'Out of stock'}
          </span>
        </div>
      </div>

      {/* Info panel */}
      <div style={{ padding: '12px', flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{
          fontWeight: 600, fontSize: '0.84rem', color: 'var(--text)',
          overflow: 'hidden', textOverflow: 'ellipsis',
          whiteSpace: 'nowrap', lineHeight: 1.3,
        }}>
          {product.name}
        </div>
        <div style={{
          fontSize: '0.72rem', color: 'var(--text-mute)',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {product.category}
        </div>
        <div style={{
          marginTop: 'auto', paddingTop: '8px',
          fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 600,
          color: hasStock ? 'var(--accent)' : 'var(--text-faint)',
        }}>
          ৳{minPrice !== null ? minPrice.toLocaleString() : '--'}
        </div>
      </div>
    </Link>
  );
}
