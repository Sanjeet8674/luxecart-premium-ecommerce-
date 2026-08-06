import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY || "re_dummy");

const FROM = process.env.EMAIL_FROM || "LuxeCart <noreply@luxecart.store>";

export async function sendOTPEmail(to: string, name: string, otp: string) {
  return resend.emails.send({
    from: FROM,
    to,
    subject: `Your LuxeCart Verification Code: ${otp}`,
    html: `
      <div style="font-family:Inter,sans-serif;background:#0a0a0f;color:#fff;padding:40px;border-radius:16px;max-width:480px;margin:0 auto">
        <h1 style="color:#7c3aed;margin-bottom:8px">LuxeCart</h1>
        <p style="color:#a1a1aa;margin-bottom:24px">Premium Shopping Experience</p>
        <h2 style="margin-bottom:8px">Hi ${name},</h2>
        <p style="color:#a1a1aa">Your verification code is:</p>
        <div style="background:#13131a;border:1px solid #7c3aed;border-radius:12px;padding:24px;text-align:center;margin:24px 0">
          <span style="font-size:36px;font-weight:700;letter-spacing:12px;color:#7c3aed">${otp}</span>
        </div>
        <p style="color:#a1a1aa;font-size:14px">This code expires in 10 minutes. Do not share it with anyone.</p>
      </div>
    `,
  });
}

export async function sendOrderConfirmationEmail(
  to: string,
  name: string,
  orderNumber: string,
  total: number,
  items: { name: string; quantity: number; price: number }[]
) {
  const itemsHtml = items
    .map(
      (i) =>
        `<tr>
          <td style="padding:8px;color:#e4e4e7">${i.name}</td>
          <td style="padding:8px;color:#e4e4e7;text-align:center">${i.quantity}</td>
          <td style="padding:8px;color:#7c3aed;text-align:right">₹${i.price}</td>
        </tr>`
    )
    .join("");

  return resend.emails.send({
    from: FROM,
    to,
    subject: `Order Confirmed — #${orderNumber}`,
    html: `
      <div style="font-family:Inter,sans-serif;background:#0a0a0f;color:#fff;padding:40px;border-radius:16px;max-width:560px;margin:0 auto">
        <h1 style="color:#7c3aed">LuxeCart</h1>
        <h2>Order Confirmed! 🎉</h2>
        <p style="color:#a1a1aa">Hi ${name}, your order <strong style="color:#fff">#${orderNumber}</strong> has been placed successfully.</p>
        <table style="width:100%;border-collapse:collapse;margin:24px 0">
          <thead>
            <tr style="border-bottom:1px solid #27272a">
              <th style="padding:8px;text-align:left;color:#a1a1aa">Product</th>
              <th style="padding:8px;color:#a1a1aa">Qty</th>
              <th style="padding:8px;text-align:right;color:#a1a1aa">Price</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
          <tfoot>
            <tr style="border-top:1px solid #27272a">
              <td colspan="2" style="padding:12px;color:#a1a1aa">Total</td>
              <td style="padding:12px;color:#f59e0b;font-weight:700;text-align:right">₹${total}</td>
            </tr>
          </tfoot>
        </table>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/orders" style="background:#7c3aed;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;display:inline-block">Track Order</a>
      </div>
    `,
  });
}

export async function sendPasswordResetEmail(
  to: string,
  name: string,
  resetUrl: string
) {
  return resend.emails.send({
    from: FROM,
    to,
    subject: "Reset Your LuxeCart Password",
    html: `
      <div style="font-family:Inter,sans-serif;background:#0a0a0f;color:#fff;padding:40px;border-radius:16px;max-width:480px;margin:0 auto">
        <h1 style="color:#7c3aed">LuxeCart</h1>
        <h2>Reset Your Password</h2>
        <p style="color:#a1a1aa">Hi ${name}, click the button below to reset your password. This link expires in 1 hour.</p>
        <a href="${resetUrl}" style="background:#7c3aed;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;display:inline-block;margin-top:16px">Reset Password</a>
        <p style="color:#71717a;font-size:12px;margin-top:24px">If you didn't request this, please ignore this email.</p>
      </div>
    `,
  });
}
