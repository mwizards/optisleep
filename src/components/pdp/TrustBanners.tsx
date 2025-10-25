import { TrustBadge } from '@/types/product';
import { ShieldCheck, Truck, RotateCcw, Award, Leaf, FlaskConical } from 'lucide-react';

interface TrustBannersProps {
  badges?: TrustBadge[];
}

const defaultBadges: TrustBadge[] = [
  {
    id: '1',
    icon: 'shield',
    label: 'Testat de Terți',
  },
  {
    id: '2',
    icon: 'truck',
    label: 'Livrare Gratuită',
  },
  {
    id: '3',
    icon: 'rotate',
    label: 'Retur 60 Zile',
  },
  {
    id: '4',
    icon: 'award',
    label: 'Certificat GMP',
  },
  {
    id: '5',
    icon: 'leaf',
    label: 'Fără OGM',
  },
  {
    id: '6',
    icon: 'flask',
    label: 'Studiat Clinic',
  },
];

const iconMap: Record<string, any> = {
  shield: ShieldCheck,
  truck: Truck,
  rotate: RotateCcw,
  award: Award,
  leaf: Leaf,
  flask: FlaskConical,
};

export function TrustBanners({ badges = defaultBadges }: TrustBannersProps) {
  return (
    <section className="relative border-y border-neutral-200 bg-white py-8">
      <div className="container mx-auto px-container">
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 lg:gap-x-16">
          {badges.map((badge) => {
            const Icon = iconMap[badge.icon] || ShieldCheck;

            return (
              <div
                key={badge.id}
                className="flex items-center gap-3 text-neutral-700 transition-colors hover:text-brand-forest"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-sage/10">
                  <Icon className="h-5 w-5 text-brand-forest" />
                </div>
                <span className="font-medium text-sm">{badge.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
