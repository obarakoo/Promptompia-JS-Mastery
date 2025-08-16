# Promptopia - AI Prompt Sharing Platform

Promptopia is an open-source AI prompting tool for the modern world. It allows users to discover, create, and share creative prompts with the community.

## Features

- 🔐 **Google OAuth Authentication** - Secure user authentication
- ✨ **Create & Share Prompts** - Share your AI prompts with the world
- 🔍 **Search & Discover** - Find prompts by tags, usernames, or content
- 👤 **User Profiles** - Manage your prompts and profile
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Modern UI** - Beautiful gradient design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 13, React 18, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js with Google OAuth
- **Styling**: Tailwind CSS with custom gradients

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB database
- Google OAuth credentials

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd promptopia
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `env.example` to `.env.local` and fill in your credentials:
   ```bash
   cp env.example .env.local
   ```

   Required environment variables:
   - `GOOGLE_ID` - Google OAuth Client ID
   - `GOOGLE_CLIENT_SECRET` - Google OAuth Client Secret
   - `MONGODB_URI` - MongoDB connection string
   - `NEXTAUTH_URL` - Your app URL (http://localhost:3000 for development)
   - `NEXTAUTH_SECRET` - Random secret for NextAuth (generate with `openssl rand -base64 32`)

4. **Set up Google OAuth**
   
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`

5. **Set up MongoDB**
   
   - Create a MongoDB database (local or cloud)
   - Get your connection string
   - Add it to `MONGODB_URI` in `.env.local`

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
promptopia/
├── app/                    # Next.js 13 app directory
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── prompt/        # Prompt CRUD operations
│   │   └── users/         # User management
│   ├── create-prompt/     # Create prompt page
│   ├── profile/           # User profile page
│   ├── update-prompt/     # Edit prompt page
│   ├── layout.jsx         # Root layout
│   └── page.jsx           # Home page
├── components/             # React components
│   ├── Feed.jsx           # Display all prompts
│   ├── Form.jsx           # Create/edit prompt form
│   ├── Nav.jsx            # Navigation bar
│   ├── Profile.jsx        # User profile
│   ├── PromptCard.jsx     # Individual prompt card
│   └── Provider.jsx       # NextAuth provider
├── models/                 # MongoDB models
│   ├── Prompt.js          # Prompt schema
│   └── User.js            # User schema
├── styles/                 # Global styles
│   └── globals.css        # Tailwind and custom CSS
└── utils/                  # Utility functions
    └── mongodb.js         # Database connection
```

## API Endpoints

### Authentication
- `POST /api/auth/signin` - Sign in with Google
- `POST /api/auth/signout` - Sign out

### Prompts
- `GET /api/prompt` - Get all prompts
- `POST /api/prompt/new` - Create new prompt
- `GET /api/prompt/[id]` - Get prompt by ID
- `PATCH /api/prompt/[id]` - Update prompt
- `DELETE /api/prompt/[id]` - Delete prompt

### Users
- `GET /api/users/[id]` - Get user by ID
- `PATCH /api/users/[id]` - Update user
- `GET /api/users/[id]/posts` - Get user's prompts

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Inspired by modern AI prompt sharing platforms
- Built with Next.js 13 and modern React patterns
- Styled with Tailwind CSS for beautiful, responsive design
