import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { pricing } from "@/lib/data";

export default function PricingPage() {
  return (
    <div className="page-shell space-y-8">
      <div className="page-hero card-sheen space-y-4 px-7 py-8 md:px-8">
        <Badge label="Pricing" />
        <h1 className="text-4xl font-semibold text-mist">Flexible plans for every learner.</h1>
        <p className="max-w-2xl text-haze">
          Start free, then upgrade when you want unlimited lessons, mock interviews, and mentor
          feedback.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {pricing.map((plan, index) => (
          <div
            key={plan.name}
            className={`glass card-sheen flex flex-col justify-between rounded-3xl p-6 shadow-card ${
              index === 1 ? "border border-electric/40" : "border border-white/10"
            }`}
          >
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-haze">{plan.name}</div>
              <div className="mt-4 text-3xl font-semibold text-mist">{plan.price}</div>
              <div className="mt-1 text-sm text-haze">{plan.cadence}</div>
              <div className="mt-5 grid gap-3 text-sm text-haze">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-electric" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <Button
                href="/dashboard"
                label={index === 1 ? "Go Pro" : "Get Started"}
                variant={index === 1 ? "primary" : "outline"}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="glass card-sheen rounded-3xl p-6 text-sm text-haze">
        Need team onboarding or custom interview prep? Email us at hello@algoforge.ai.
      </div>
    </div>
  );
}
