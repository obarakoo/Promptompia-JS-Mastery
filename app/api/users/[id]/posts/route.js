import { connectDB } from '@utils/mongodb';
import Prompt from '@models/Prompt';

export async function GET(req, { params }) {
  try {
    await connectDB();
    
    const prompts = await Prompt.find({ creator: params.id })
      .populate('creator')
      .sort({ createdAt: -1 });

    return new Response(JSON.stringify(prompts), { status: 200 });
  } catch (error) {
    return new Response('Failed to fetch user prompts', { status: 500 });
  }
}
