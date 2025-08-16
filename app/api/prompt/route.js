import { connectDB } from '@utils/mongodb';
import Prompt from '@models/Prompt';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

export async function GET(req) {
  try {
    await connectDB();
    
    const prompts = await Prompt.find({})
      .populate('creator')
      .sort({ createdAt: -1 });

    return new Response(JSON.stringify(prompts), { status: 200 });
  } catch (error) {
    return new Response('Failed to fetch all prompts', { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return new Response('Unauthorized', { status: 401 });
    }

    await connectDB();
    const { prompt, tag } = await req.json();

    const newPrompt = await Prompt.create({
      creator: session.user.id,
      prompt,
      tag,
    });

    return new Response(JSON.stringify(newPrompt), { status: 201 });
  } catch (error) {
    return new Response('Failed to create a new prompt', { status: 500 });
  }
}
