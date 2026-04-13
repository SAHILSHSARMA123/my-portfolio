# Portfolio Setup Guide ✨

## Quick Start (5 Minutes)

### Step 1: Install & Run
```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000 in your browser
```

## Personalization Checklist

### ✅ Essential Updates (Required)

- [ ] **Name** - Update "Sahil Sharma" to your name
  - Files: `Hero.tsx`, `Footer.tsx`, `layout.tsx`, `Navbar.tsx`
  
- [ ] **Contact Email** - Update email address
  - Files: `Contact.tsx`, `About.tsx`
  
- [ ] **Phone Number** - Add your phone
  - File: `About.tsx`, `Contact.tsx`
  
- [ ] **Location** - Update location
  - File: `About.tsx`, `Contact.tsx`

### ✅ Content Updates

- [ ] **About Section** - Write your bio
  - File: `components/sections/About.tsx`
  - Replace the bio paragraph with your story
  
- [ ] **Projects** - Add your projects
  - File: `components/sections/Projects.tsx`
  - Update title, description, tags, links
  - Add/remove projects as needed
  
- [ ] **Experience** - Add your work history
  - File: `components/sections/Experience.tsx`
  - Update job titles, companies, descriptions
  
- [ ] **Education** - Update education section
  - File: `components/sections/Experience.tsx`
  - Update degrees and institutions
  
- [ ] **Skills** - Customize your skills
  - File: `components/sections/About.tsx`
  - Update skill categories and items
  - File: `components/sections/TechStack.tsx`
  - Update technologies and tools

### ✅ Profile Customization

- [ ] **Profile Image** - Replace avatar
  - Location: `public/profile-avatar.jpg`
  - Recommended size: 400x400px
  - Format: JPG or PNG
  
- [ ] **Social Links** - Update social media
  - Files: `Footer.tsx`, `Contact.tsx`, `Navbar.tsx`
  - Add your GitHub, LinkedIn, Twitter URLs

### ✅ SEO & Metadata

- [ ] **Page Title** - Update in `app/layout.tsx`
  - Change from "Sahil Sharma - Frontend Developer"
  
- [ ] **Description** - Update in `app/layout.tsx`
  - Write a compelling 160-character description
  
- [ ] **Favicon** - Update favicon
  - Replace files in `public/` directory

## File-by-File Customization

### 1. **Hero Section** - `components/sections/Hero.tsx`
```typescript
// Line ~15: Update your role
const fullText = 'Your Job Title Here'

// Line ~112: Update description
// Change "Crafting beautiful, responsive..." to your intro

// Line ~131: Update stats
// Customize the 10+, 2+ yrs, 8+ values
```

### 2. **About Section** - `components/sections/About.tsx`
```typescript
// Update bio paragraphs (lines ~80-95)
// Customize skills categories (lines ~175-195)
// Update contact info (lines ~109-120)
```

### 3. **Tech Stack** - `components/sections/TechStack.tsx`
```typescript
// Update technologies array (lines ~8-45)
// Add/remove tools and frameworks
// Update descriptions
```

### 4. **Projects** - `components/sections/Projects.tsx`
```typescript
const projects = [
  {
    title: 'Project Name',
    description: 'What does it do?',
    tags: ['React', 'Tailwind', 'API'],
    github: 'https://github.com/yourname/project',
    live: 'https://project-live-url.com',
    date: 'Month Year - Month Year',
  },
  // Add more...
]
```

### 5. **Experience** - `components/sections/Experience.tsx`
```typescript
const experiences = [
  {
    role: 'Job Title',
    company: 'Company Name',
    period: 'Start - End',
    location: 'City, Country',
    description: [
      'Achievement 1',
      'Achievement 2',
      'Achievement 3',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL'],
  },
  // Add more...
]
```

### 6. **Contact** - `components/sections/Contact.tsx`
```typescript
// Update contact email (line ~55)
const contactInfo = [
  {
    value: 'your.email@example.com',
    href: 'mailto:your.email@example.com',
  },
  // Update phone and location
]

// Update social links (lines ~66-80)
```

### 7. **Navbar** - `components/Navbar.tsx`
```typescript
// Update logo/initials (line ~57)
<div className="text-2xl md:text-3xl font-bold...">
  YN {/* Change SS to your initials */}
</div>

// Update navigation links if needed (lines ~30-38)
```

### 8. **Footer** - `components/Footer.tsx`
```typescript
// Update name (line ~50)
// Update bio (lines ~52-54)
// Update social links (lines ~78-92)
```

## Color Customization

### Change Color Scheme

Find and replace in your files:

**Blue → Purple → Pink Gradient (Current)**
- Primary: `from-blue-400 to-purple-400`
- Secondary: `from-purple-500 to-pink-500`
- Accent: `border-purple-500`

**Example: Change to Blue → Cyan**
1. Replace `purple-400` → `cyan-400`
2. Replace `purple-500` → `cyan-500`
3. Replace `purple-500/20` → `cyan-500/20`

### Update in:
- `components/Navbar.tsx`
- `components/sections/*.tsx`
- `components/Footer.tsx`

## Adding New Sections

To add a new section:

1. **Create component** in `components/sections/NewSection.tsx`
2. **Import in page.tsx**:
```tsx
import NewSection from '@/components/sections/NewSection'
```
3. **Add to main section**:
```tsx
<section id="new-section">
  <NewSection />
</section>
```
4. **Update navbar links** in `components/Navbar.tsx`

## Deployment Checklist

Before going live:

- [ ] All content updated and proofread
- [ ] Profile image added
- [ ] Social links correct
- [ ] Contact form working (add backend if needed)
- [ ] All project links working
- [ ] Mobile responsiveness checked
- [ ] Performance tested
- [ ] SEO metadata updated
- [ ] No console errors
- [ ] Links to GitHub/LinkedIn working

## Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Configure environment variables (if needed)
5. Deploy!

**Auto-deployment**: Future pushes to main branch auto-deploy

## Common Issues & Solutions

### ❌ "Port 3000 already in use"
```bash
# Kill process on port 3000
# macOS/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### ❌ "Module not found"
```bash
# Clear cache and reinstall
rm -rf node_modules .next
pnpm install
pnpm dev
```

### ❌ "Styles not applying"
```bash
# Rebuild Tailwind
pnpm build
pnpm dev
```

### ❌ "Form not working"
- Add your backend API endpoint in `Contact.tsx`
- Or connect to Vercel Edge Functions
- Or use a service like Formspree, Netlify Forms

## Next Steps

1. ✅ **Customize your content** - Follow the checklist above
2. ✅ **Test thoroughly** - Check all sections, links, animations
3. ✅ **Deploy** - Push to Vercel or your hosting
4. ✅ **Share** - Add link to GitHub, resume, LinkedIn

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [React Docs](https://react.dev)

## Support

For help:
1. Check README.md
2. Review component comments
3. Check browser console for errors
4. Test on different devices

---

**You're all set! Happy coding! 🚀**
