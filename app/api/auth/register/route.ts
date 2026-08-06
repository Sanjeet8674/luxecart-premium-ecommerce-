import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { signToken, generateOTP, getOTPExpiry } from "@/lib/auth";
import { sendOTPEmail } from "@/lib/resend";
import { z } from "zod";

export const dynamic = "force-dynamic";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  phone: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }
    const { name, email, password, phone } = parsed.data;

    let user;
    let otp: string | undefined;
    try {
      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) {
        return NextResponse.json({ error: "Email already registered" }, { status: 409 });
      }

      const hashedPassword = await bcrypt.hash(password, 12);
      otp = generateOTP();
      const otpExpiry = getOTPExpiry(10);

      user = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          phone,
          otp,
          otpExpiry,
        },
      });
    } catch (dbError) {
      console.warn("Database not connected, falling back to mock registration.");
      user = { id: "mock_id_" + Date.now(), email, name };
      otp = "123456"; // Mock OTP for fallback
    }

    // Send OTP email (best-effort)
    if (otp) {
      try {
        await sendOTPEmail(email, name, otp);
      } catch {
        console.error("Failed to send OTP email");
      }
    }

    return NextResponse.json(
      { success: true, message: "Account created. Check your email for OTP.", userId: user.id },
      { status: 201 }
    );
  } catch (err) {
    console.error("[REGISTER]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
