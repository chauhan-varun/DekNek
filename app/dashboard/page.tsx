import { auth } from '@/auth'
import prisma from '@/lib/prisma'
import { redirect } from 'next/navigation'
import { LayoutDashboard, Package, CreditCard, Clock, Plus, ExternalLink, ArrowRight, UserCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/login')

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      models: {
        orderBy: { createdAt: 'desc' }
      }
    }
  })

  if (!user) redirect('/login')

  return (
    <div className="container mx-auto px-6 py-16 bg-background min-h-screen">
      <div className="flex flex-col md:flex-row items-start justify-between mb-16 gap-8 border-b border-border pb-12">
        <div className="flex items-center gap-6">
          <Avatar className="w-24 h-24 border-4 border-card shadow-xl">
            <AvatarImage src={session.user?.image || ''} />
            <AvatarFallback className="bg-primary text-white text-3xl font-black">
              {user.name?.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
                {user.name}
              </h1>
              <Badge variant="secondary" className="rounded-full bg-primary/10 text-primary border-none text-[10px] font-black px-3 py-1">
                {user.plan.toUpperCase()}
              </Badge>
            </div>
            <p className="text-lg text-muted-foreground font-medium flex items-center gap-2">
              <UserCircle size={18} /> @{user.email?.split('@')[0]}
            </p>
          </div>
        </div>
        <Button size="lg" className="h-14 px-10 rounded-full font-black bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20" asChild>
          <Link href="/upload">
            <Plus size={20} className="mr-2" /> New Model
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          { 
            icon: <Package size={22} />, 
            label: "Total Models", 
            value: user.models.length, 
            color: "text-primary bg-primary/10" 
          },
          { 
            icon: <CreditCard size={22} />, 
            label: "Active Plan", 
            value: user.plan, 
            color: "text-foreground bg-muted",
            isPlan: true
          },
          { 
            icon: <Clock size={22} />, 
            label: "Member Since", 
            value: new Date(user.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }), 
            color: "text-foreground bg-muted" 
          },
        ].map((stat, i) => (
          <div key={i} className={`p-8 rounded-[2rem] bg-card border border-border flex flex-col justify-between min-h-[180px] transition-all hover:border-primary/30`}>
            <div className="flex items-center justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.color}`}>
                {stat.icon}
              </div>
              <span className="font-black text-muted-foreground uppercase tracking-widest text-[10px]">{stat.label}</span>
            </div>
            <div className="flex items-end justify-between">
              <p className="text-4xl font-black tracking-tighter text-foreground">
                {stat.value}
              </p>
              {stat.isPlan && (
                <Link href="/pricing" className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
                  Manage <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl font-black tracking-tight flex items-center gap-3">
          Your <span className="text-primary">Masterpieces</span>
          <span className="text-muted-foreground text-lg">({user.models.length})</span>
        </h2>
        <Button variant="ghost" size="sm" className="rounded-full px-6 font-bold text-primary hover:bg-primary/10" asChild>
          <Link href="/community">View Global Gallery</Link>
        </Button>
      </div>
      
      {user.models.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {(user.models as any[]).map((model) => (
            <div key={model.id} className="group flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border bg-muted">
                <img src={model.imageUrl} alt={model.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <Button size="lg" className="rounded-full font-bold bg-white text-black hover:bg-white/90">
                    <ExternalLink size={18} className="mr-2" /> View Details
                  </Button>
                </div>
              </div>
              <div className="px-2">
                <h3 className="text-lg font-bold truncate tracking-tight mb-1">{model.title}</h3>
                <div className="flex items-center gap-2">
                  <Badge className="bg-muted text-muted-foreground hover:bg-muted border-none text-[10px] font-bold px-2 py-0">
                    {model.category}
                  </Badge>
                  <span className="text-[10px] font-bold text-muted-foreground/60 uppercase">
                    Added {new Date(model.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Card className="border-dashed border-2 border-border bg-card/40 rounded-[3rem] py-24 shadow-inner">
          <CardContent className="flex flex-col items-center text-center px-6">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center text-muted-foreground mb-8">
              <Package size={44} />
            </div>
            <h3 className="text-3xl font-black mb-3 tracking-tight">No models yet</h3>
            <p className="text-muted-foreground mb-12 max-w-sm font-medium leading-relaxed">
              Your creative journey starts here. Upload your first 3D masterpiece to showcase it to the world.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black rounded-full h-16 px-12 text-lg shadow-lg shadow-primary/20" asChild>
              <Link href="/upload">Upload Your First Model</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

