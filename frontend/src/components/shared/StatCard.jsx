import React from 'react';

const StatCard = ({ icon, value, label, color = 'var(--accent-primary)', trend, onClick }) => (
  <div
    className="card"
    style={{
      padding: '20px',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'var(--transition)',
    }}
    onClick={onClick}
    onMouseEnter={e => { if (onClick) e.currentTarget.style.borderColor = color; }}
    onMouseLeave={e => { if (onClick) e.currentTarget.style.borderColor = 'var(--border)'; }}
  >
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
      <div style={{
        width: 44, height: 44,
        background: `${color}18`,
        borderRadius: 'var(--radius-sm)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22,
      }}>
        {icon}
      </div>
      {trend !== undefined && (
        <span style={{
          fontSize: 12, fontWeight: 600,
          color: trend >= 0 ? 'var(--accent-green)' : 'var(--accent-red)',
          background: trend >= 0 ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
          padding: '3px 8px', borderRadius: 100,
        }}>
          {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div style={{
      fontFamily: 'var(--font-display)',
      fontSize: 32, fontWeight: 800,
      color, lineHeight: 1, marginBottom: 4,
    }}>
      {value}
    </div>
    <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>
      {label}
    </div>
  </div>
);

export default StatCard;
