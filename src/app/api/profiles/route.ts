import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Fetch all profiles
export async function GET() {
  try {
    console.log('Fetching profiles...')
    const profiles = await prisma.profile.findMany({
      orderBy: { createdAt: 'desc' },
    })
    console.log('Profiles fetched successfully:', profiles.length)
    return NextResponse.json(profiles, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching profiles:', error)
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      meta: error.meta
    })
    return NextResponse.json(
      { error: 'Failed to fetch profiles', details: error.message },
      { status: 500 }
    )
  }
}

// POST - Create a new profile
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, bio } = body

    console.log('Creating profile with data:', { name, email, bio })

    const profile = await prisma.profile.create({
      data: { name, email, bio: bio || null },
    })

    console.log('Profile created successfully:', profile.id)
    return NextResponse.json(profile, { status: 201 })
  } catch (error: any) {
    console.error('Error creating profile:', error)
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      meta: error.meta
    })
    return NextResponse.json(
      { error: 'Failed to create profile', details: error.message },
      { status: 500 }
    )
  }
}
