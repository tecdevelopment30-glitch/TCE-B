import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const email = process.env.ADMIN_EMAIL || 'admin@tce-b.com';
const passwordHash = process.env.ADMIN_PASSWORD_HASH || bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'ChangeMeStrongly123!', 10);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid email or password format.' }, { status: 400 });
    }

    const { email: inputEmail, password } = parsed.data;
    const validEmail = inputEmail.toLowerCase() === email.toLowerCase();
    const validPassword = await bcrypt.compare(password, passwordHash);

    if (!validEmail || !validPassword) {
      return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
    }

    const token = jwt.sign({ email: inputEmail, role: 'admin' }, process.env.JWT_SECRET || 'dev-secret', {
      expiresIn: '8h',
    });

    return NextResponse.json({ token });
  } catch (error) {
    return NextResponse.json({ error: 'Unable to log in.' }, { status: 500 });
  }
}
