import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, phone, childAge, startDate, referral, questions } = body;

    // Basic validation
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required.' },
        { status: 400 }
      );
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    // In production, this would send an email notification or save to a database.
    // For now, we log the inquiry and return success.
    console.log('=== New Schoolhouse Inquiry ===');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Phone:', phone || 'N/A');
    console.log('Child Age:', childAge || 'N/A');
    console.log('Start Date:', startDate || 'N/A');
    console.log('Referral:', referral || 'N/A');
    console.log('Questions:', questions || 'N/A');
    console.log('============================');

    return NextResponse.json(
      { success: true, message: 'Inquiry received. We will be in touch soon.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
