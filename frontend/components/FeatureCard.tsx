interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  color: string;
  delay?: number;
}

export default function FeatureCard({ icon, title, description, color, delay = 0 }: FeatureCardProps) {
  return (
    <div
      className="feature-card"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Hover glow */}
      <div
        className="card-glow"
        style={{ background: `radial-gradient(circle at 40% 0%, ${color}18, transparent 65%)` }}
      />

      {/* Icon container */}
      <div style={{
        width: '3.25rem', height: '3.25rem', borderRadius: '0.875rem',
        background: color + '18',
        border: `1px solid ${color}35`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.5rem', marginBottom: '1.125rem',
        boxShadow: `0 4px 14px ${color}18`,
        flexShrink: 0,
      }}>
        {icon}
      </div>

      {/* Text */}
      <h3 style={{
        fontSize: '1rem', fontWeight: 700, color: '#eef4f0',
        marginBottom: '0.5rem', transition: 'color 0.2s ease',
      }}>
        {title}
      </h3>
      <p style={{ fontSize: '0.875rem', color: '#6b7d72', lineHeight: 1.65 }}>
        {description}
      </p>

      <style>{`.feature-card:hover h3 { color: #4ade80; }`}</style>
    </div>
  );
}
