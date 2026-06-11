"use client";

import Link from 'next/link';

export function StatCardsGrid({ statItems }: { statItems: any[] }) {
  return (
    <div className="grid" style={{ marginBottom: 32 }}>
      {statItems.map((stat, i) => (
        <Link
          key={i}
          href={stat.link}
          style={{ textDecoration: 'none' }}
        >
          <div 
            className="card card-body"
            style={{
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              borderLeft: `4px solid ${stat.color}`,
              height: '100%'
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
              (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 32px ${stat.color}33`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.boxShadow = '';
            }}
          >
            <p style={{ margin: 0, color: stat.color, fontWeight: 900, fontSize: '0.85em' }}>
              {stat.label}
            </p>
            <h2 className="price" style={{ margin: '12px 0 0 0', color: 'white' }}>
              {stat.value}
            </h2>
          </div>
        </Link>
      ))}
    </div>
  );
}