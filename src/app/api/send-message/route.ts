import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend with API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder');

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // In a real scenario, make sure to add your RESEND_API_KEY to .env.local
    if (!process.env.RESEND_API_KEY) {
      console.log('Would send email via Resend:', message);
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return NextResponse.json({ success: true, simulated: true });
    }

    const data = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>', // Change to your verified domain
      to: 'rajath@example.com', // Change to your email
      subject: 'New message from your macOS Portfolio',
      text: message,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
