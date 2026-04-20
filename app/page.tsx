import Link from 'next/link'
import { Box, ArrowRight, Layers, Zap, Globe, Check, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function Home() {
  return (
    <div className="flex flex-col gap-32 pb-32 bg-background">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden border-b border-border">
        <div className="container mx-auto px-6 text-center relative z-10">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5 rounded-full bg-primary/10 text-primary border-none text-xs font-bold tracking-wide">
            <Sparkles size={14} className="mr-2" /> NEXT-GEN 3D PLATFORM
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[0.85] text-foreground">
            Design the <span className="text-primary">Future</span> <br />
            in 3D dimensions.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
            The professional marketplace for world-class 3D assets. <br className="hidden md:block" />
            High-fidelity models for your next masterpiece.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-10 text-lg font-bold rounded-full bg-primary hover:bg-primary/90 text-white" asChild>
              <Link href="/community">
                Explore Gallery <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-10 text-lg font-bold rounded-full border-border hover:bg-muted" asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-foreground tracking-tight">Why <span className="text-primary">DekNek</span>?</h2>
          <p className="text-muted-foreground text-lg font-medium">The most professional platform for 3D designers.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: <Zap size={28} />, title: "Ultra Fast", desc: "Instant previews and lightning-fast downloads for every model." },
            { icon: <Layers size={28} />, title: "High Fidelity", desc: "Premium models with production-ready topology and textures." },
            { icon: <ShieldCheck size={28} />, title: "Verified Assets", desc: "Every asset is manually reviewed by our quality control team." },
          ].map((feature, i) => (
            <div key={i} className="flex flex-col p-8 rounded-3xl bg-card border border-border hover:border-primary/40 transition-colors">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-muted-foreground font-medium leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Simple <span className="text-primary">Pricing</span></h2>
          <p className="text-muted-foreground text-lg font-medium">Choose the plan that fits your creative workflow.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { name: "Starter", price: "Free", features: ["10 Downloads/mo", "Public Gallery", "Basic Support", "Community Access"], button: "Get Started", variant: "outline" },
            { name: "Pro", price: "$29", features: ["Unlimited Downloads", "Private Models", "Priority Support", "Custom Licensing", "Early Access"], button: "Upgrade to Pro", variant: "default", popular: true },
            { name: "Studio", price: "$99", features: ["Team Access", "API Access", "Custom Integrations", "Dedicated Manager", "White Labeling"], button: "Contact Sales", variant: "outline" },
          ].map((plan, i) => (
            <Card key={i} className={`relative overflow-hidden flex flex-col border border-border bg-card rounded-[2.5rem] p-4 ${plan.popular ? 'ring-2 ring-primary border-transparent' : ''}`}>
              <CardHeader className="pb-8">
                <div className="flex justify-between items-start mb-4">
                  <CardTitle className="text-2xl font-bold tracking-tight">{plan.name}</CardTitle>
                  {plan.popular && (
                    <Badge className="rounded-full bg-primary text-white font-bold text-[10px] px-3 py-0.5">POPULAR</Badge>
                  )}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black tracking-tighter">{plan.price}</span>
                  {plan.price !== 'Free' && <span className="text-muted-foreground font-bold">/mo</span>}
                </div>
              </CardHeader>
              <CardContent className="flex-grow pb-12">
                <ul className="space-y-4">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                        <Check size={12} strokeWidth={4} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-0">
                <Button className={`w-full h-14 font-black rounded-full text-base ${plan.popular ? 'bg-primary hover:bg-primary/90 text-white' : 'bg-muted hover:bg-muted/80 text-foreground'}`} variant={plan.variant as any} asChild>
                  <Link href="/signup">{plan.button}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="container mx-auto px-6 py-24 text-center border-t border-border mt-12">
        <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">Ready to <span className="text-primary">start</span>?</h2>
        <Button size="lg" className="h-16 px-12 text-xl font-bold rounded-full bg-primary hover:bg-primary/90 text-white" asChild>
          <Link href="/signup">Join DekNek Today</Link>
        </Button>
      </section>
    </div>
  )
}

