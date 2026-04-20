'use client'

import { useState } from 'react'
import { Check, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false)

  const plans = [
    {
      name: "Plus",
      description: "For personal use",
      monthlyPrice: 19,
      yearlyPrice: 190,
      features: [
        "Up to 5 team members",
        "Basic components library",
        "Community support",
        "1GB storage space"
      ],
      cta: "Purchase",
      popular: false
    },
    {
      name: "Pro",
      description: "For professionals",
      monthlyPrice: 49,
      yearlyPrice: 490,
      features: [
        "Unlimited team members",
        "Advanced components",
        "Priority support",
        "Unlimited storage"
      ],
      cta: "Purchase",
      popular: true
    }
  ]

  return (
    <div className="container mx-auto px-6 py-24 bg-background min-h-screen">
      <div className="text-center mb-20">
        <h1 className="text-6xl font-black tracking-tighter mb-6 text-foreground">
          Pricing
        </h1>
        <p className="text-xl text-muted-foreground font-medium mb-12">
          Check out our affordable pricing plans
        </p>

        <div className="flex items-center justify-center gap-4">
          <span className={`text-sm font-bold ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>Monthly</span>
          <button 
            onClick={() => setIsYearly(!isYearly)}
            className="relative w-12 h-6 rounded-full bg-secondary border border-border transition-colors focus:outline-none"
          >
            <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-primary transition-transform ${isYearly ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
          <span className={`text-sm font-bold ${isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>Yearly</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {plans.map((plan) => (
          <Card key={plan.name} className={`relative flex flex-col border-border bg-card rounded-[2.5rem] p-4 transition-all hover:border-primary/50 shadow-sm ${plan.popular ? 'ring-1 ring-primary/20' : ''}`}>
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-white border-none font-bold px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">
                  Most Popular
                </Badge>
              </div>
            )}
            
            <CardHeader className="pt-8 px-6">
              <CardTitle className="text-2xl font-black text-foreground mb-1">{plan.name}</CardTitle>
              <CardDescription className="text-sm font-medium text-muted-foreground">{plan.description}</CardDescription>
            </CardHeader>
            
            <CardContent className="px-6 flex-grow">
              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-foreground">
                    ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-muted-foreground font-bold">/{isYearly ? 'year' : 'month'}</span>
                </div>
                <p className="text-xs text-muted-foreground font-bold mt-2 uppercase tracking-wider">
                  Billed ${isYearly ? plan.yearlyPrice : plan.monthlyPrice * 12} annually
                </p>
              </div>

              <div className="space-y-4 pt-8 border-t border-border/50">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full border border-border flex items-center justify-center text-foreground">
                      <Check size={12} />
                    </div>
                    <span className="text-sm font-medium text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>

            <CardFooter className="pb-8 px-6 pt-10">
              <Button className="w-full h-12 rounded-full font-black text-sm bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/10">
                {plan.cta} <ArrowRight size={16} className="ml-2" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-24 text-center">
        <p className="text-muted-foreground text-sm font-medium">
          Have questions? <button className="text-primary font-bold hover:underline">Contact our sales team</button>
        </p>
      </div>
    </div>
  )
}
