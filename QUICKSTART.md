# 🚀 Quick Start Guide

Get Promptopia running in 5 minutes!

## 1. Setup Environment
```bash
npm run setup
```
This creates `.env.local` with a generated NextAuth secret.

## 2. Configure Credentials
Edit `.env.local` and add your:
- Google OAuth credentials
- MongoDB connection string

## 3. Start Development Server
```bash
npm run dev
```

## 4. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 5. (Optional) Add Sample Data
```bash
npm run seed
```

## 🎯 What You'll See

- **Homepage**: Beautiful landing page with search functionality
- **Navigation**: Sign in/out, create prompts, view profile
- **Feed**: Browse and search through AI prompts
- **Authentication**: Google OAuth integration
- **Responsive Design**: Works on all devices

## 🔧 Troubleshooting

- **Build errors**: Make sure `.env.local` exists and has valid credentials
- **Database errors**: Check MongoDB connection string
- **Auth errors**: Verify Google OAuth credentials

## 📚 Next Steps

- Read the full [README.md](README.md) for detailed setup
- Customize the UI in `styles/globals.css`
- Add new features to the components
- Deploy to Vercel or your preferred platform

## 🆘 Need Help?

- Check the console for error messages
- Verify all environment variables are set
- Ensure MongoDB is running and accessible
- Confirm Google OAuth is properly configured
