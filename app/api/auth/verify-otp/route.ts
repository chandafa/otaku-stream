import { z } from "zod"

const verifyOtpSchema = z.object({
  email: z.string().email(),
  otp: z.string().length(4),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validatedData = verifyOtpSchema.parse(body)

    // TODO: Verify OTP from database or cache
    // Check if OTP matches and hasn't expired

    // For now, accept any 4-digit code
    if (validatedData.otp.length === 4) {
      return Response.json({ message: "OTP verified successfully" }, { status: 200 })
    }

    return Response.json({ error: "Invalid OTP" }, { status: 400 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json({ error: error.errors[0].message }, { status: 400 })
    }

    return Response.json({ error: "Verification failed" }, { status: 500 })
  }
}
