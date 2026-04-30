import { NextResponse } from "next/server";


export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email');
  console.log(email, 'route js email check');
  

  try {
    const user = {
        name: 'Neve Wise',
        email: 'neturejax@mailinator.com',
        image: 'https://i.ibb.co/MDD7qS0K/191a676ba25b.webp',
        role: 'user',
        createdAt: '2026-04-30T18:10:16.354Z',
      };
    return NextResponse.json(user);
  } catch (error) {
    console.error('Error fetching auth data:', error);
    return NextResponse.json({ error: 'Failed to fetch auth data' }, { status: 500 });
  }
}

