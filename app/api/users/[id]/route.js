import { connectDB } from '@utils/mongodb';
import User from '@models/User';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';

export async function GET(req, { params }) {
  try {
    await connectDB();
    
    const user = await User.findById(params.id);
    
    if (!user) return new Response('User Not Found', { status: 404 });
    
    return new Response(JSON.stringify(user), { status: 200 });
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
    const { username, image } = await req.json();

    const updatedUser = await User.findByIdAndUpdate(
      params.id,
      { username, image },
      { new: true }
    );

    return new Response(JSON.stringify(updatedUser), { status: 200 });
  } catch (error) {
    return new Response('Error Updating User', { status: 500 });
  }
}
