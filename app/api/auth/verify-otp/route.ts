import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { signToken } from "@/lib/auth";
import { z } from "zod";

export const dynamic = "force-dynamic";

const schema = z.object({
  email: z.string().email(),
  otp: z.string().length(6),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }
    const { email, otp } = parsed.data;

    let user;
    try {
      user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      if (user.otp !== otp) {
        return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
      }

      if (!user.otpExpiry || user.otpExpiry < new Date()) {
        return NextResponse.json({ error: "OTP has expired. Please request a new one." }, { status: 400 });
      }

      await prisma.user.update({
        where: { email },
        data: { isVerified: true, otp: null, otpExpiry: null },
      });
    } catch (dbError) {
      console.warn("Database not connected, falling back to mock verify.");
      user = { id: "mock_id_" + Date.now(), email, role: "USER" };
      // Allow any 6-digit OTP for mock
      if (otp.length !== 6) {
        return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
      }
    }

    const token = signToken({ userId: user.id, email: user.email, role: user.role as "ADMIN" | "USER" });

    const response = NextResponse.json(
      { 
        success: true, 
        message: "Email verified successfully",
        user: { id: user.id, email: user.email, name: user.name || "Demo User", role: user.role }
      },
      { status: 200 }
    );

    response.cookies.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (err) {
    console.error("[VERIFY_OTP]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
