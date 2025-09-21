# AI Video Analyzer - Whop App

A powerful AI-powered video analysis tool that generates viral titles, descriptions, and hashtags from your videos. Built as a Whop app using Next.js and integrated with OpenAI and AssemblyAI.

## ✨ Features

- **AI-Powered Analysis**: Generate viral content using OpenAI's advanced language models
- **Video Transcription**: Convert video to text using AssemblyAI's speech recognition
- **Platform Optimization**: Tailored content for TikTok, YouTube, and Instagram
- **Fast & Regular Modes**: Choose between speed and accuracy
- **Whop Integration**: Seamless authentication and user management
- **Modern UI**: Beautiful, responsive design with Tailwind CSS

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd whop-ai-video-analyzer
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Environment Variables
Copy the `env.template` file to `.env.local` and fill in your credentials:

```bash
cp env.template .env.local
```

Edit `.env.local` with your actual values:

```env
# Whop Configuration
NEXT_PUBLIC_WHOP_APP_ID=your_whop_app_id_here
WHOP_APP_SECRET=your_whop_app_secret_here
NEXT_PUBLIC_WHOP_PUBLIC_KEY=your_whop_public_key_here

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here

# AssemblyAI Configuration
ASSEMBLY_AI_API_KEY=your_assembly_ai_api_key_here

# App Configuration
NEXT_PUBLIC_APP_NAME="AI Video Analyzer"
NEXT_PUBLIC_APP_DESCRIPTION="Generate viral titles, descriptions, and hashtags from your videos"
```

### 4. Get Your Whop Credentials

1. Go to [Whop Dashboard](https://whop.com/dashboard)
2. Create a new app or select an existing one
3. Copy your App ID, App Secret, and Public Key
4. Paste them in your `.env.local` file

### 5. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Configuration

### Whop App Setup

1. **Create a Whop App**:
   - Visit [Whop Dashboard](https://whop.com/dashboard)
   - Click "Create App"
   - Fill in app details and select your product

2. **Configure App Settings**:
   - Set your app's redirect URL to `http://localhost:3000` (for development)
   - Copy your App ID, Secret, and Public Key

3. **Set Up Webhooks** (Optional):
   - Configure webhook endpoints for user events
   - Set webhook URL to `https://yourdomain.com/api/webhooks`

### API Keys

- **OpenAI**: Get your API key from [OpenAI Platform](https://platform.openai.com/)
- **AssemblyAI**: Get your API key from [AssemblyAI](https://www.assemblyai.com/)

## 📁 Project Structure

```
whop-ai-video-analyzer/
├── app/                    # Next.js 13+ app directory
│   ├── layout.tsx         # Root layout with Whop provider
│   ├── page.tsx           # Main page with authentication
│   └── globals.css        # Global styles
├── components/             # React components
│   ├── VideoAnalyzer.tsx  # Main video analysis component
│   └── LoginPage.tsx      # Whop login page
├── services/               # Business logic
│   └── VideoProcessingService.ts
├── types/                  # TypeScript type definitions
│   └── VideoAnalysisResult.ts
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── env.template            # Environment variables template
```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Features

1. **New Components**: Add to `components/` directory
2. **New Services**: Add to `services/` directory
3. **New Types**: Add to `types/` directory
4. **New Pages**: Add to `app/` directory

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

- **Netlify**: Use `npm run build` and deploy the `out` directory
- **Railway**: Deploy directly from GitHub
- **DigitalOcean App Platform**: Connect your repository

## 🔒 Security

- Never commit your `.env.local` file
- Keep your API keys secure
- Use environment variables for all sensitive data
- Implement rate limiting for production use

## 📱 Whop App Features

- **User Authentication**: Seamless login with Whop
- **Subscription Management**: Access control based on user plans
- **User Profiles**: Personalized experience for each user
- **Analytics**: Track usage and engagement

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

- **Whop Documentation**: [docs.whop.com](https://docs.whop.com)
- **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)
- **OpenAI API**: [platform.openai.com/docs](https://platform.openai.com/docs)
- **AssemblyAI**: [assemblyai.com/docs](https://www.assemblyai.com/docs)

## 🎯 Roadmap

- [ ] User analytics dashboard
- [ ] Batch video processing
- [ ] Custom AI model training
- [ ] Social media integration
- [ ] Mobile app version
- [ ] Advanced content optimization

---

Built with ❤️ using Next.js, Whop, and AI
