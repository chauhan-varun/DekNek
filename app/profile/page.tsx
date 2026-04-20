import { auth } from '@/auth'
import prisma from '@/lib/prisma'
import { redirect } from 'next/navigation'
import { User, Mail, CreditCard, Shield, Settings, ChevronRight, Check, AtSign } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default async function ProfilePage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/login')

  const user = await prisma.user.findUnique({
    where: { id: session.user.id }
  })

  if (!user) redirect('/login')

  return (
    <div className="container mx-auto px-6 py-16 max-w-4xl bg-background min-h-screen">
      <div className="mb-16 border-b border-border pb-10">
        <h1 className="text-5xl font-black tracking-tight mb-4 text-foreground">
          Account <span className="text-primary">Settings</span>
        </h1>
        <p className="text-lg text-muted-foreground font-medium leading-relaxed">
          Manage your personal information, billing, and global preferences.
        </p>
      </div>

      <div className="grid gap-10">
        {/* Profile Card */}
        <div className="p-10 rounded-[3rem] bg-card border border-border relative overflow-hidden shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative group">
              <Avatar className="w-40 h-40 border-8 border-background shadow-2xl">
                <AvatarImage src={session.user?.image || ''} />
                <AvatarFallback className="bg-primary text-5xl font-black text-white">
                  {user.name?.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer backdrop-blur-[2px]">
                <span className="text-white text-xs font-black uppercase tracking-widest">Change Photo</span>
              </div>
            </div>
            
            <div className="flex-grow text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                <h2 className="text-4xl font-black tracking-tighter text-foreground">{user.name}</h2>
                <Badge variant="secondary" className="w-fit mx-auto md:mx-0 bg-primary/10 text-primary border-none font-black uppercase tracking-widest text-[10px] px-3 py-1 rounded-full">
                  {user.plan} CREATOR
                </Badge>
              </div>
              <div className="space-y-2">
                <p className="text-muted-foreground flex items-center justify-center md:justify-start gap-2 font-bold text-lg">
                  <Mail size={20} className="text-primary" /> {user.email}
                </p>
                <p className="text-muted-foreground flex items-center justify-center md:justify-start gap-2 font-bold text-lg">
                  <AtSign size={20} className="text-primary" /> @{user.email?.split('@')[0]}
                </p>
              </div>
            </div>
            
            <Button variant="outline" className="rounded-full px-10 h-14 font-black border-border hover:bg-muted text-foreground transition-all">
              Edit Profile
            </Button>
          </div>
        </div>

        {/* Subscription Info */}
        <div className="rounded-[3rem] border border-border bg-card overflow-hidden shadow-sm">
          <div className="p-10 border-b border-border bg-muted/30">
            <div className="flex items-center gap-5 mb-2">
              <div className="w-14 h-14 bg-primary text-white rounded-[1.25rem] flex items-center justify-center shadow-lg shadow-primary/20">
                <CreditCard size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-black tracking-tight text-foreground">Subscription Plan</h3>
                <p className="text-muted-foreground font-medium">Manage your billing and tier benefits.</p>
              </div>
            </div>
          </div>

          <div className="p-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-10 p-10 border border-primary/20 bg-primary/5 rounded-[2.5rem]">
              <div className="flex items-center gap-8">
                <div className="w-20 h-20 bg-background border-4 border-primary/10 rounded-full flex items-center justify-center text-primary text-3xl font-black shadow-inner">
                  {user.plan.charAt(0)}
                </div>
                <div>
                  <h4 className="text-2xl font-black mb-1 text-foreground">{user.plan} Membership</h4>
                  <p className="text-base text-muted-foreground font-bold flex items-center gap-2">
                    <Check size={18} className="text-primary" /> All premium features active
                  </p>
                </div>
              </div>
              <Button className="w-full md:w-auto h-16 px-12 bg-primary hover:bg-primary/90 text-white font-black rounded-full shadow-xl shadow-primary/20 transition-all text-lg">
                Upgrade Account
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { icon: <Shield size={24} />, label: "Security", desc: "Password and 2FA settings" },
            { icon: <Settings size={24} />, label: "Preferences", desc: "Notification and UI themes" },
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-[2.5rem] border border-border bg-card hover:border-primary/50 transition-all cursor-pointer group shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-all">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-black tracking-tight text-foreground">{item.label}</h3>
                  <p className="text-sm font-medium text-muted-foreground">{item.desc}</p>
                </div>
              </div>
              <ChevronRight className="text-muted-foreground group-hover:translate-x-2 transition-all" />
            </div>
          ))}
        </div>

        <div className="pt-12 text-center pb-8">
          <p className="text-sm text-muted-foreground font-black uppercase tracking-[0.2em] mb-6 opacity-60">Need help with your account?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <Button variant="link" className="text-foreground hover:text-primary font-black text-sm uppercase tracking-widest h-auto p-0 hover:no-underline">
              Contact Support
            </Button>
            <div className="hidden sm:block w-2 h-2 rounded-full bg-border"></div>
            <Button variant="link" className="text-destructive/60 hover:text-destructive font-black text-sm uppercase tracking-widest h-auto p-0 hover:no-underline">
              Delete Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

