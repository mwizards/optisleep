import { LucideIcon } from "lucide-react";

interface ProblemCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const ProblemCard = ({ icon: Icon, title, description }: ProblemCardProps) => {
  return (
    <div className="flex flex-col items-center text-center p-8 rounded-2xl bg-card border border-border shadow-soft">
      <div className="w-16 h-16 rounded-full bg-destructive/5 flex items-center justify-center mb-6">
        <Icon className="w-8 h-8 text-destructive/70" />
      </div>
      <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground font-light leading-relaxed">{description}</p>
    </div>
  );
};
