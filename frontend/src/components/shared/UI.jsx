import React from 'react';

export const LoadingSpinner = ({ size = 40, text = '' }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: '48px 24px' }}>
    <div
      className="loading-spinner"
      style={{ width: size, height: size, borderWidth: size > 32 ? 3 : 2 }}
    />
    {text && <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>{text}</p>}
  </div>
);

export const EmptyState = ({ icon = '📭', title = 'Nothing here yet', description = '', action = null }) => (
  <div style={{
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    padding: '80px 24px', textAlign: 'center',
  }}>
    <div style={{ fontSize: 64, marginBottom: 16, opacity: 0.3 }}>{icon}</div>
    <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 8 }}>{title}</h3>
    {description && <p style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 360, lineHeight: 1.6 }}>{description}</p>}
    {action && <div style={{ marginTop: 24 }}>{action}</div>}
  </div>
);

export const PageHeader = ({ title, subtitle, children }) => (
  <div style={{
    display: 'flex', alignItems: 'flex-start',
    justifyContent: 'space-between', gap: 16,
    padding: '40px 0 28px',
    borderBottom: '1px solid var(--border)',
    marginBottom: 28,
    flexWrap: 'wrap',
  }}>
    <div>
      <h1 style={{
        fontFamily: 'var(--font-display)', fontSize: 32,
        fontWeight: 800, letterSpacing: '-0.02em',
      }}>{title}</h1>
      {subtitle && (
        <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginTop: 6 }}>{subtitle}</p>
      )}
    </div>
    {children && <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>{children}</div>}
  </div>
);

export const SectionTitle = ({ children, subtitle }) => (
  <div style={{ marginBottom: 20 }}>
    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: subtitle ? 4 : 0 }}>
      {children}
    </h2>
    {subtitle && <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{subtitle}</p>}
  </div>
);
