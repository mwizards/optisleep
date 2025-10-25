import { CheckCircle2 } from "lucide-react";

interface TrustBadgeProps {
  icon?: React.ReactNode;
  text: string;
}

export const TrustBadge = ({ icon, text }: TrustBadgeProps) => {
  return (
    <div className="flex items-center gap-2 text-sm">
      {icon || <CheckCircle2 className="w-4 h-4 text-primary" />}
      <span className="text-muted-foreground">{text}</span>
    </div>
  );
};
