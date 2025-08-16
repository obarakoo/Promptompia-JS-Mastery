import { connectDB } from '@utils/mongodb';
import Prompt from '@models/Prompt';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';

export async function GET(req, { params }) {
  try {
    await connectDB();
    
    const prompt = await Prompt.findById(params.id).populate('creator');
    
    if (!prompt) return new Response('Prompt Not Found', { status: 404 });
    
    return new Response(JSON.stringify(prompt), { status: 200 });
  } catch (error) {
    return new Response('Error', { status: 500 });
  }
}

export async function PATCH(req, { params }) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return new Response('Unauthorized', { status: 401 });
    }

    await connectDB();
    const { prompt, tag } = await req.json();

    const existingPrompt = await Prompt.findById(params.id);
    
    if (!existingPrompt) {
      return new Response('Prompt not found', { status: 404 });
    }

    if (existingPrompt.creator.toString() !== session.user.id) {
      return new Response('Unauthorized', { status: 401 });
    }

    const updatedPrompt = await Prompt.findByIdAndUpdate(
      params.id,
      { prompt, tag },
      { new: true }
    );

    return new Response(JSON.stringify(updatedPrompt), { status: 200 });
  } catch (error) {
    return new Response('Error Updating Prompt', { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return new Response('Unauthorized', { status: 401 });
    }

    await connectDB();
    const prompt = await Prompt.findById(params.id);
    
    if (!prompt) {
      return new Response('Prompt not found', { status: 404 });
    }

    if (prompt.creator.toString() !== session.user.id) {
      return new Response('Unauthorized', { status: 401 });
    }

    await Prompt.findByIdAndRemove(params.id);

    return new Response('Prompt deleted successfully', { status: 200 });
  } catch (error) {
    return new Response('Error deleting prompt', { status: 500 });
  }
}
