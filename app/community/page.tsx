import prisma from '@/lib/prisma'
import { Heart, MessageSquare, Filter, Share2, Compass, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const MOCK_MODELS = [
  { id: '1', title: 'Cyberpunk Helmet', category: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800', user: { name: 'Alex', image: 'https://i.pravatar.cc/150?u=alex' } },
  { id: '2', title: 'Mechanical Arm', category: 'Prosthetics', imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800', user: { name: 'Sarah', image: 'https://i.pravatar.cc/150?u=sarah' } },
  { id: '3', title: 'Futuristic Chair', category: 'Furniture', imageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800', user: { name: 'Mike', image: 'https://i.pravatar.cc/150?u=mike' } },
  { id: '4', title: 'Space Explorer', category: 'Characters', imageUrl: 'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?auto=format&fit=crop&q=80&w=800', user: { name: 'Elena', image: 'https://i.pravatar.cc/150?u=elena' } },
  { id: '5', title: 'VR Headset', category: 'Gadgets', imageUrl: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=800', user: { name: 'Tom', image: 'https://i.pravatar.cc/150?u=tom' } },
  { id: '6', title: 'Neon Blade', category: 'Weapons', imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=800', user: { name: 'Ryu', image: 'https://i.pravatar.cc/150?u=ryu' } },
]

export default async function CommunityPage() {
  let models: any[] = []
  try {
    models = await prisma.model.findMany({
      include: { user: true },
      orderBy: { createdAt: 'desc' }
    })
  } catch (e) {
    console.error("DB fetch failed, using mock data")
  }

  const displayModels = models.length > 0 ? models : MOCK_MODELS

  return (
    <div className="container mx-auto px-6 py-16 bg-background min-h-screen">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 border-b border-border pb-12">
        <div className="max-w-2xl">
          <Badge variant="secondary" className="mb-4 px-4 py-1.5 rounded-full bg-primary/10 text-primary border-none text-[10px] font-black tracking-widest">
            <Compass size={14} className="mr-2 inline" /> DISCOVER
          </Badge>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-4 text-foreground">
            Community <span className="text-primary">Showcase</span>
          </h1>
          <p className="text-lg text-muted-foreground font-medium leading-relaxed">
            Explore the latest high-fidelity 3D assets crafted by our <br className="hidden md:block" /> world-class designers.
          </p>
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
          <Button variant="secondary" size="sm" className="rounded-full gap-2 font-bold px-6 h-10 bg-primary text-white border-none">
            All Assets
          </Button>
          {['Accessories', 'Furniture', 'Characters', 'Gadgets', 'Weapons'].map((cat) => (
            <Button key={cat} variant="ghost" size="sm" className="rounded-full px-6 h-10 font-bold text-muted-foreground hover:text-foreground hover:bg-muted">
              {cat}
            </Button>
          ))}
          <Button variant="outline" size="icon" className="rounded-full h-10 w-10 shrink-0 border-border">
            <Filter size={18} />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {displayModels.map((model: any) => (
          <div key={model.id} className="group flex flex-col gap-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] border border-border bg-card shadow-sm transition-all hover:shadow-xl hover:border-primary/20">
              <img 
                src={model.imageUrl} 
                alt={model.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-6 left-6">
                <Badge className="bg-black/60 text-white backdrop-blur-md border-none font-black uppercase tracking-widest text-[9px] px-3 py-1 rounded-full">
                  {model.category}
                </Badge>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            
            <div className="px-2">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-black truncate tracking-tighter mb-1 text-foreground">{model.title}</h3>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6 border border-border">
                      <AvatarImage src={model.user?.image} />
                      <AvatarFallback className="bg-primary text-white text-[10px] font-bold">
                        {model.user?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-bold text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                      @{model.user?.name?.toLowerCase().replace(' ', '_') || 'designer'}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" size="icon" className="h-10 w-10 rounded-full bg-muted hover:bg-primary/10 hover:text-primary transition-all">
                    <Heart size={20} />
                  </Button>
                  <Button variant="secondary" size="icon" className="h-10 w-10 rounded-full bg-muted hover:bg-primary/10 hover:text-primary transition-all">
                    <Share2 size={20} />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-xs font-black text-muted-foreground uppercase tracking-widest">
                    <MessageSquare size={16} className="text-primary" /> 12
                  </div>
                  <div className="flex items-center gap-2 text-xs font-black text-muted-foreground uppercase tracking-widest">
                    <TrendingUp size={16} className="text-primary" /> 840
                  </div>
                </div>
                <Button variant="link" className="text-primary font-black text-xs uppercase tracking-widest p-0 h-auto hover:no-underline hover:text-primary/80">
                  View Case Study
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

