interface SchemeCardProps {
  scheme: {
    id: number;
    name: string;
    fullName: string;
    category: string;
    benefit: string;
    description: string;
    eligibility: string;
    color: string;
    icon: string;
    ministry: string;
    launchYear: number;
    link: string;
    documents: string[];
    howToApply: string;
    treatment?: string[];
  };
  onClick: () => void;
}

export default function SchemeCard({ scheme, onClick }: SchemeCardProps) {
  return (
    <button
      id={`scheme-card-${scheme.id}`}
      onClick={onClick}
      style={{
        width: '100%',
        textAlign: 'left',
        background: 'var(--surface-2)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-xl)',
        padding: '1.375rem',
        cursor: 'pointer',
        transition: 'border-color 0.2s ease, background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.875rem',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.background = 'var(--surface-3)';
        el.style.borderColor = 'var(--border-g)';
        el.style.transform = 'translateY(-3px)';
        el.style.boxShadow = '0 12px 32px rgba(0,0,0,0.35)';
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.background = 'var(--surface-2)';
        el.style.borderColor = 'var(--border)';
        el.style.transform = 'translateY(0)';
        el.style.boxShadow = 'none';
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.875rem', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '3rem', height: '3rem', borderRadius: '0.75rem', flexShrink: 0,
            background: scheme.color + '22',
            border: `1px solid ${scheme.color}38`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.375rem',
          }}>
            {scheme.icon}
          </div>
          <div>
            <h3 style={{ fontWeight: 700, color: '#eef4f0', fontSize: '0.9375rem', lineHeight: 1.3, marginBottom: '0.25rem' }}>
              {scheme.name}
            </h3>
            <span style={{
              fontSize: '0.75rem', padding: '0.125rem 0.625rem', borderRadius: '9999px',
              background: scheme.color + '18', color: scheme.color,
              fontWeight: 500, textTransform: 'capitalize',
            }}>
              {scheme.category}
            </span>
          </div>
        </div>
        <span style={{ color: '#4ade80', fontSize: '1rem', flexShrink: 0 }}>↗</span>
      </div>

      {/* Benefit */}
      <div>
        <span style={{
          fontSize: '0.8125rem', fontWeight: 600,
          padding: '0.25rem 0.75rem', borderRadius: '0.5rem',
          background: 'rgba(34,197,94,0.1)', color: '#4ade80',
          border: '1px solid rgba(34,197,94,0.18)',
        }}>
          💰 {scheme.benefit}
        </span>
      </div>

      {/* Description */}
      <p className="line-clamp-2" style={{ fontSize: '0.875rem', color: '#6b7d72', lineHeight: 1.6 }}>
        {scheme.description}
      </p>

      {/* Footer */}
      <div style={{
        paddingTop: '0.75rem',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: '0.75rem', color: '#3d5244' }}>Since {scheme.launchYear}</span>
        <span style={{ fontSize: '0.8125rem', color: '#22c55e', fontWeight: 600 }}>View Details →</span>
      </div>
    </button>
  );
}
