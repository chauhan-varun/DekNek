'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Upload, Box, Check, Loader2, AlertCircle, ImageIcon, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'

export default function UploadPage() {
  const [formData, setFormData] = useState({ title: '', category: 'Accessories' })
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const selectedFile = e.target.files[0]
      setFile(selectedFile)
      setPreview(URL.createObjectURL(selectedFile))
      toast.success("Image selected successfully")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) {
      setError('Please select an image')
      toast.error("Please select an image")
      return
    }

    setLoading(true)
    setError('')

    const data = new FormData()
    data.append('file', file)
    data.append('title', formData.title)
    data.append('category', formData.category)

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: data,
      })

      if (res.ok) {
        toast.success("Model published successfully!")
        router.push('/community')
      } else {
        const result = await res.json()
        setError(result.message || 'Upload failed')
        toast.error(result.message || 'Upload failed')
      }
    } catch (err) {
      setError('Connection error')
      toast.error("Connection error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-6 py-16 bg-background min-h-screen">
      <div className="mb-16 max-w-2xl border-b border-border pb-10">
        <h1 className="text-5xl font-black tracking-tight mb-4 text-foreground">
          Publish <span className="text-primary">Masterpiece</span>
        </h1>
        <p className="text-lg text-muted-foreground font-medium">
          Share your high-fidelity 3D creation with the DekNek community.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-10">
          <div 
            className={`relative aspect-[4/3] rounded-[3rem] border-2 border-dashed transition-all duration-500 flex flex-col items-center justify-center cursor-pointer overflow-hidden group shadow-sm
              ${preview ? 'border-primary bg-card' : 'border-border hover:border-primary/50 bg-card/50'}`}
            onClick={() => document.getElementById('file-input')?.click()}
          >
            {preview ? (
              <img src={preview} alt="Preview" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            ) : (
              <div className="flex flex-col items-center text-center p-12">
                <div className="w-24 h-24 bg-primary/10 text-primary rounded-[2rem] flex items-center justify-center mb-8 transition-transform group-hover:scale-110 shadow-lg shadow-primary/5">
                  <Upload size={40} />
                </div>
                <h3 className="text-2xl font-black mb-3 tracking-tight">Drop preview image</h3>
                <p className="text-muted-foreground text-base font-medium max-w-[240px] leading-relaxed">
                  JPG, PNG or WEBP. <br /> Recommended size 1600x1200.
                </p>
              </div>
            )}
            <input 
              id="file-input" 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileChange} 
            />
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive px-6 py-5 rounded-[1.5rem] flex items-center gap-4 animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={24} />
              <span className="text-base font-black uppercase tracking-wide">{error}</span>
            </div>
          )}
        </div>

        <Card className="border-border bg-card rounded-[3rem] p-4 shadow-xl">
          <CardHeader className="pt-10 px-8">
            <CardTitle className="text-3xl font-black tracking-tight">Model Details</CardTitle>
            <CardDescription className="text-base font-medium">Fill in the information to publish your model.</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-10 pt-4">
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="space-y-3">
                <Label htmlFor="title" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Model Title</Label>
                <Input
                  id="title"
                  placeholder="e.g. Cyberpunk Mech Helmet"
                  required
                  className="h-14 bg-background border-border rounded-2xl px-6 focus-visible:ring-primary/20 text-lg font-bold"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="space-y-3">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Category</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(val) => { if (val) setFormData({ ...formData, category: val }) }}
                >
                  <SelectTrigger className="h-14 bg-background border-border rounded-2xl px-6 focus-visible:ring-primary/20 text-lg font-bold">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-border bg-popover shadow-2xl">
                    {['Accessories', 'Furniture', 'Characters', 'Gadgets', 'Weapons', 'Architecture'].map(cat => (
                      <SelectItem key={cat} value={cat} className="rounded-xl py-3 font-bold">{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-6">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-16 font-black text-xl shadow-xl rounded-full bg-primary hover:bg-primary/90 text-white shadow-primary/20"
                >
                  {loading ? (
                    <Loader2 className="animate-spin h-8 w-8" />
                  ) : (
                    <span className="flex items-center gap-3">
                      Publish Model <Check size={28} />
                    </span>
                  )}
                </Button>
                <p className="text-center text-xs text-muted-foreground mt-8 font-bold uppercase tracking-widest px-4 opacity-60">
                  By publishing, you confirm that you own the rights to this asset.
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

