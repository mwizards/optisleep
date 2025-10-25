interface FeatureCardProps {
  title: string;
  subtitle: string;
  description: string;
}

export const FeatureCard = ({ title, subtitle, description }: FeatureCardProps) => {
  return (
    <div className="p-8 rounded-2xl bg-card border border-border shadow-soft hover:shadow-cta transition-all duration-300">
      <div className="text-foreground/60 font-medium text-sm mb-2 uppercase tracking-wide">{title}</div>
      <h3 className="text-2xl font-bold mb-4 text-foreground">{subtitle}</h3>
      <p className="text-muted-foreground leading-relaxed font-light">{description}</p>
    </div>
  );
};
