import { NextResponse } from 'next/server';
import { z } from 'zod';
import nodemailer from 'nodemailer';

const orderSchema = z.object({
  fullName: z.string().min(2),
  address: z.string().min(6),
  phoneNumber: z.string().min(8),
  whatsappNumber: z.string().optional(),
  items: z.array(z.object({ id: z.string(), title: z.string(), price: z.number(), quantity: z.number() })).min(1),
  total: z.number().min(0),
});

const smtpConfig = {
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = orderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid order details.' }, { status: 400 });
    }

    const order = parsed.data;
    const customerEmail = process.env.CUSTOMER_SUPPORT_EMAIL || 'hello@tce-b.com';
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@tce-b.com';

    const transporter = nodemailer.createTransport(smtpConfig);
    const orderSummary = order.items
      .map((item) => `<li>${item.title} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</li>`)
      .join('');

    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'TCE-B <no-reply@example.com>',
      to: customerEmail,
      subject: 'Your TCE-B order confirmation',
      html: `
        <h2>Thank you for your order.</h2>
        <p>We have received your request and will contact you as soon as possible.</p>
        <p><strong>Name:</strong> ${order.fullName}</p>
        <p><strong>Address:</strong> ${order.address}</p>
        <p><strong>Phone:</strong> ${order.phoneNumber}</p>
        <p><strong>WhatsApp:</strong> ${order.whatsappNumber || 'Not provided'}</p>
        <ul>${orderSummary}</ul>
        <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
      `,
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'TCE-B <no-reply@example.com>',
      to: adminEmail,
      subject: 'New TCE-B order received',
      html: `
        <h2>New Order</h2>
        <p><strong>Customer:</strong> ${order.fullName}</p>
        <p><strong>Address:</strong> ${order.address}</p>
        <p><strong>Phone:</strong> ${order.phoneNumber}</p>
        <p><strong>WhatsApp:</strong> ${order.whatsappNumber || 'Not provided'}</p>
        <ul>${orderSummary}</ul>
        <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
      `,
    });

    return NextResponse.json({ success: true, message: 'Order received.' });
  } catch (error) {
    return NextResponse.json({ error: 'Unable to process order.' }, { status: 500 });
  }
}
