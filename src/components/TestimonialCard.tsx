import { Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  location: string;
  initials: string;
}

export const TestimonialCard = ({ quote, name, role, location, initials }: TestimonialCardProps) => {
  return (
    <div className="p-8 rounded-2xl bg-card border border-border shadow-soft">
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-foreground/80 text-foreground/80" />
        ))}
      </div>
      <p className="text-lg font-medium mb-6 text-foreground leading-relaxed">"{quote}"</p>
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center font-semibold text-foreground">
          {initials}
        </div>
        <div>
          <div className="font-semibold text-foreground">{name}</div>
          <div className="text-sm text-muted-foreground font-light">{role}, {location}</div>
        </div>
      </div>
    </div>
  );
};
