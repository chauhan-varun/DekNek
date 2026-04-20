import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await req.formData()
    const file = formData.get('file') as File
    const title = formData.get('title') as string
    const category = formData.get('category') as string

    if (!file || !title || !category) {
      return NextResponse.json({ message: 'Missing fields' }, { status: 400 })
    }

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const uploadResponse: any = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'deknek-models' },
        (error, result) => {
          if (error) {
            console.error("Cloudinary error:", error)
            reject(error)
          } else {
            resolve(result)
          }
        }
      ).end(buffer)
    })

    const model = await prisma.model.create({
      data: {
        title,
        category,
        imageUrl: uploadResponse.secure_url,
        userId: session.user.id,
      },
    })

    return NextResponse.json(model, { status: 201 })
  } catch (err: any) {
    console.error("Upload process error:", err)
    return NextResponse.json(
      {
        message: err.message || 'Upload failed',
        details: err.name || 'Internal Error',
      },
      { status: 500 }
    )
  }
}
