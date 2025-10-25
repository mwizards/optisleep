import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
      <div className="container mx-auto px-container max-w-4xl text-center space-y-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-brand-sage/10 px-4 py-2 text-sm font-medium text-brand-forest mb-6">
          <Sparkles className="h-4 w-4" />
          Demo Page
        </div>

        <h1 className="font-display text-5xl lg:text-7xl font-semibold text-neutral-900 leading-[1.1] tracking-tight">
          Premium PDP Template
        </h1>

        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
          A complete Product Detail Page for supplements with Timeline/Codeage-inspired design.
          Built with React, TypeScript, and Tailwind CSS.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link to="/product">
            <Button
              size="lg"
              className="bg-gradient-cta text-white shadow-cta hover:shadow-hover transition-all duration-300 text-lg px-8 py-6 h-auto group"
            >
              View Product Page
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>

          <a
            href="https://github.com/anthropics/claude-code"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-neutral-300 hover:border-neutral-400 text-neutral-700 text-lg px-8 py-6 h-auto"
            >
              View Documentation
            </Button>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-brand-forest mb-2">8</div>
            <div className="text-sm text-neutral-600">Premium Components</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-brand-terracotta mb-2">100%</div>
            <div className="text-sm text-neutral-600">TypeScript</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-brand-gold mb-2">{"<2s"}</div>
            <div className="text-sm text-neutral-600">LCP Target</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
