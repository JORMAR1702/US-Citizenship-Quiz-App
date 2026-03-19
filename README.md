# 🇺🇸 US Citizenship Practice Quiz App

A responsive, mobile-friendly practice quiz application for the US Citizenship Naturalization Test (2025 Standard).

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC)

## ✨ Features

- 📱 **Mobile-First Design** - Optimized for smartphones and microlearning
- 📚 **128-Question Bank** - Complete 2025 USCIS test questions
- 🎯 **20 Random Questions** - Each quiz selects 20 random questions
- ⚡ **Instant Feedback** - Immediate visual feedback on answers
- 🏆 **Official Pass/Fail Rules** - Implements USCIS "stop-early" logic:
  - ✅ Pass with 12 correct answers
  - ❌ Fail with 9 incorrect answers
- 📍 **Dynamic Questions** - Placeholder for location-specific answers
- 📊 **Detailed Results** - Score breakdown and question review

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- Git

### Local Development

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/us-citizenship-quiz.git

# Navigate to project
cd us-citizenship-quiz

# Install dependencies
bun install

# Start development server
bun run dev

# Open http://localhost:3000
```

## 🌐 Free Deployment Options

### Option 1: Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/us-citizenship-quiz)

1. Fork or clone this repository to your GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign up with GitHub (free)
4. Click **"Add New Project"**
5. Import your repository
6. Click **"Deploy"** - Done! ✅

**Free Tier:** 100GB bandwidth/month, unlimited deploys

---

### Option 2: Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub (free)
3. Click **"Add new site"** → **"Import an existing project"**
4. Select your GitHub repository
5. Click **"Deploy site"** - Done! ✅

**Free Tier:** 100GB bandwidth/month, 300 build minutes

---

### Option 3: Cloudflare Pages

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Sign up with GitHub (free)
3. Click **"Create a project"**
4. Select your repository
5. Configure:
   - **Build command:** `bun run build`
   - **Output directory:** `.next`
6. Click **"Save and Deploy"** - Done! ✅

**Free Tier:** Unlimited bandwidth, 500 builds/month

---

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main quiz component
│   │   ├── layout.tsx        # App layout
│   │   └── globals.css       # Global styles
│   ├── components/ui/        # shadcn/ui components
│   ├── data/
│   │   └── citizenship-questions.ts  # 128 question bank
│   └── hooks/                # Custom React hooks
├── public/                   # Static assets
├── vercel.json              # Vercel configuration
├── netlify.toml             # Netlify configuration
├── wrangler.toml            # Cloudflare configuration
└── package.json
```

## 🎮 How to Use

1. **Start Quiz** - Click "Start Practice Quiz" on the intro screen
2. **Answer Questions** - Select one of four options per question
3. **Get Feedback** - See if you're correct immediately
4. **Track Progress** - View your score and remaining questions
5. **See Results** - Review all answers at the end
6. **Play Again** - Restart with new random questions

## 📋 Quiz Rules (USCIS Standard)

| Requirement | Details |
|-------------|---------|
| Total Questions | 20 random from 128-question bank |
| Pass Threshold | 12 correct answers |
| Fail Threshold | 9 incorrect answers |
| Format | Multiple choice (4 options) |

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Icons:** [Lucide Icons](https://lucide.dev/)

## 📝 License

MIT License - Free to use, modify, and distribute.

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 📧 Support

If you find this app helpful, please ⭐ star the repository!

---

**Disclaimer:** This is a practice app for educational purposes. For official USCIS test information, visit [uscis.gov](https://www.uscis.gov/citizenship).
