import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface PricingCardProps {
  bottles: string;
  originalPrice: string;
  price: string;
  perBottle?: string;
  savings?: string;
  label?: string;
  features: string[];
  highlighted?: boolean;
  onSelect: () => void;
}

export const PricingCard = ({
  bottles,
  originalPrice,
  price,
  perBottle,
  savings,
  label,
  features,
  highlighted = false,
  onSelect,
}: PricingCardProps) => {
  return (
    <div
      className={`relative p-8 rounded-2xl border transition-all ${
        highlighted
          ? "border-foreground/20 bg-card shadow-cta scale-[1.02]"
          : "border-border bg-card shadow-soft hover:shadow-cta"
      }`}
    >
      {label && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-accent text-accent-foreground text-xs font-semibold rounded-full uppercase tracking-wide">
          {label}
        </div>
      )}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-4 text-foreground">{bottles}</h3>
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="text-xl text-muted-foreground line-through font-light">{originalPrice}</span>
          <span className="text-5xl font-bold text-foreground">{price}</span>
        </div>
        {perBottle && <p className="text-sm text-muted-foreground font-light">{perBottle}</p>}
      </div>
      <ul className="space-y-4 mb-8">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-foreground/60 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-muted-foreground font-light">{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        onClick={onSelect}
        className={`w-full py-6 text-base font-medium rounded-lg ${
          highlighted
            ? "bg-accent hover:bg-accent/90 text-accent-foreground shadow-cta"
            : "bg-foreground hover:bg-foreground/90 text-background"
        }`}
      >
        Comandă Acum
      </Button>
      {savings && (
        <p className="text-center text-sm font-medium text-accent mt-4">{savings}</p>
      )}
    </div>
  );
};
