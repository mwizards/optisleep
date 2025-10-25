import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItemProps {
  question: string;
  answer: string;
  value: string;
}

export const FAQItem = ({ question, answer, value }: FAQItemProps) => {
  return (
    <AccordionItem value={value} className="border-border bg-card rounded-xl px-6">
      <AccordionTrigger className="text-left text-foreground font-semibold hover:text-foreground/70 text-lg py-6">
        {question}
      </AccordionTrigger>
      <AccordionContent className="text-muted-foreground leading-relaxed font-light pb-6">
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
};
