import { prisma } from "@/lib/prisma"
import { z } from "zod"

const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validatedData = forgotPasswordSchema.parse(body)

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email: validatedData.email },
    })

    if (!user) {
      // Don't reveal if email exists for security
      return Response.json({ message: "If email exists, reset code has been sent" }, { status: 200 })
    }

    // Generate OTP (in production, use a proper OTP service)
    const otp = Math.floor(1000 + Math.random() * 9000).toString()

    // Store OTP with expiration (15 minutes)
    // In production, use a database or cache service like Redis
    const resetToken = {
      email: validatedData.email,
      otp,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
    }

    // TODO: Store in database or cache
    // For now, this is a placeholder

    // TODO: Send OTP via SMS or Email
    // In production, integrate with Twilio for SMS or SendGrid for Email

    return Response.json({ message: "Reset code sent successfully" }, { status: 200 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json({ error: error.errors[0].message }, { status: 400 })
    }

    return Response.json({ error: "Failed to process request" }, { status: 500 })
  }
}
