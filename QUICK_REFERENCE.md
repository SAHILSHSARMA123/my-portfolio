# Quick Reference Guide 📚

## Common Customizations (Copy & Paste)

### Update Your Name & Contact Info

**File: `components/Navbar.tsx` (line ~57)**
```tsx
<div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
  SS {/* Change to your initials */}
</div>
```

**File: `app/layout.tsx` (line ~13)**
```tsx
title: 'Sahil Sharma - Frontend Developer', // Change name and role
description: 'Modern & responsive portfolio showcasing frontend development projects and skills',
```

### Update Contact Information

**File: `components/sections/About.tsx` (lines ~109-120)**
```tsx
<div className="flex items-center gap-3">
  <span className="text-purple-400 font-semibold">📍</span>
  <span className="text-gray-300">Your City, State</span>
</div>
<div className="flex items-center gap-3">
  <span className="text-purple-400 font-semibold">📧</span>
  <span className="text-gray-300">your.email@example.com</span>
</div>
<div className="flex items-center gap-3">
  <span className="text-purple-400 font-semibold">📱</span>
  <span className="text-gray-300">+1 (555) 123-4567</span>
</div>
```

### Add a Project

**File: `components/sections/Projects.tsx` (lines ~8-45)**
```tsx
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'What does this project do?',
    tags: ['React', 'Tailwind', 'JavaScript'],
    github: 'https://github.com/yourname/project',
    live: 'https://your-project.com',
    date: 'Month Year - Month Year',
  },
  // ... add more projects
]
```

### Add Experience

**File: `components/sections/Experience.tsx` (lines ~11-40)**
```tsx
const experiences = [
  {
    id: 1,
    role: 'Your Job Title',
    company: 'Company Name',
    period: 'Month Year - Present',
    location: 'City, Country',
    description: [
      'Achievement or responsibility 1',
      'Achievement or responsibility 2',
      'Achievement or responsibility 3',
    ],
    technologies: ['React', 'TypeScript', 'Node.js'],
  },
  // ... add more experiences
]
```

### Update Social Links

**File: `components/Footer.tsx` (lines ~78-92)**
```tsx
const socialLinks = [
  {
    icon: Github,
    href: 'https://github.com/yourname',
    label: 'GitHub',
    color: 'hover:text-blue-400',
  },
  {
    icon: Linkedin,
    href: 'https://linkedin.com/in/yourprofile',
    label: 'LinkedIn',
    color: 'hover:text-blue-400',
  },
  // ... update URLs
]
```

---

## Color & Styling Quick Reference

### Change Primary Color

1. Find & Replace in all component files:
   - Search: `from-blue-400 to-purple-400`
   - Replace: `from-blue-500 to-purple-500` or your colors

2. Change accent color:
   - Search: `border-purple-500`
   - Replace: `border-cyan-500` (example)

### Common Tailwind Classes

```tsx
// Gradients
className="bg-gradient-to-r from-blue-400 to-purple-400"
className="bg-gradient-to-b from-slate-900 to-slate-950"

// Text Styling
className="text-white font-bold text-4xl"
className="text-gray-400 text-sm"

// Spacing
className="px-4 py-2" // padding
className="m-4" // margin
className="gap-4" // gap between items

// Responsive
className="text-2xl md:text-4xl lg:text-6xl"
className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// Hover Effects
className="hover:scale-105 transition-transform duration-300"
className="hover:text-purple-400 transition-colors"
```

---

## Component Structure Template

### Creating a New Section

```tsx
'use client'

import { motion } from 'framer-motion'

const NewSection = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Section Title
            </span>
          </h2>
        </motion.div>

        {/* Section Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Your content here */}
        </motion.div>
      </div>
    </section>
  )
}

export default NewSection
```

### Register New Section

1. **Create component** in `components/sections/`
2. **Import in page.tsx**:
```tsx
import NewSection from '@/components/sections/NewSection'
```
3. **Add section**:
```tsx
<section id="new-section">
  <NewSection />
</section>
```
4. **Update Navbar** in `components/Navbar.tsx`:
```tsx
const navLinks = [
  // ... existing links
  { name: 'New Section', href: '#new-section' },
]
```

---

## Animation Snippets

### Fade In Animation

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

### Scale on Hover

```tsx
<motion.div
  whileHover={{ scale: 1.05, y: -5 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>
```

### Stagger Children

```tsx
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

<motion.div variants={container} initial="hidden" animate="show">
  {items.map((item) => (
    <motion.div key={item.id} variants={item}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

### Rotating Icon

```tsx
<motion.div
  whileHover={{ rotate: 360 }}
  transition={{ duration: 0.5 }}
>
  <Icon size={24} />
</motion.div>
```

---

## Form Handling

### Update Contact Email

**File: `components/sections/Contact.tsx` (line ~55)**
```tsx
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  // Add your form submission logic here
  // Example: Send to API endpoint
  console.log('Form submitted:', formData)
}
```

### Connect to Backend

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
    if (response.ok) {
      setSubmitted(true)
    }
  } catch (error) {
    console.error('Error:', error)
  }
}
```

---

## Common Issues & Fixes

### Issue: Styles Not Applying

```bash
# Solution 1: Clear cache and rebuild
rm -rf .next
pnpm build

# Solution 2: Restart dev server
pnpm dev
```

### Issue: Import Errors

Check file paths:
- ✅ `from '@/components/Navbar'` (correct)
- ❌ `from './components/Navbar'` (wrong)
- ❌ `from '../Navbar'` (wrong)

### Issue: Animations Lagging

Reduce animation complexity:
```tsx
// Less: Complex transforms
whileHover={{ rotate: 360, scale: 1.5, y: -20, ... }}

// More: Single or two transforms
whileHover={{ scale: 1.05, y: -5 }}
```

### Issue: Mobile Menu Not Closing

Check `onClick` handler:
```tsx
onClick={() => {
  setMobileMenuOpen(false) // Add this line
  handleNavClick(link.href)
}}
```

---

## Environment Variables (if needed)

Create `.env.local`:
```
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXT_PUBLIC_ANALYTICS_ID=GA-XXXXX
```

Use in code:
```tsx
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
```

---

## Deployment Checklist

- [ ] Update all text content
- [ ] Add profile image
- [ ] Check all links work
- [ ] Test on mobile device
- [ ] Update social media URLs
- [ ] Update contact email
- [ ] Check console for errors
- [ ] Test animations on slow device
- [ ] Update metadata in layout.tsx
- [ ] Deploy to Vercel

---

## File Size Reference

Keep files optimized:
- Component: < 500 lines
- Image: < 500KB (compressed)
- Total bundle: Aim for < 2MB

---

## Useful Commands

```bash
# Development
pnpm dev                    # Start dev server
pnpm build                  # Build for production
pnpm start                  # Run production build
pnpm lint                   # Check code quality

# Cleanup
rm -rf .next                # Remove build cache
pnpm install                # Reinstall dependencies
pnpm install --force        # Force reinstall

# Type checking
tsc --noEmit                # Check TypeScript errors

# Format code
pnpm format                 # If formatter configured
```

---

## Keyboard Shortcuts

### VS Code
- `Ctrl+K Ctrl+F`: Format document
- `Ctrl+Shift+P`: Command palette
- `Ctrl+/`: Toggle comment
- `Alt+Up/Down`: Move line
- `Ctrl+D`: Select word
- `Ctrl+F`: Find and replace

---

## Browser DevTools Tips

### Debug Animations
1. Open DevTools (F12)
2. Go to Performance tab
3. Record animation
4. Check frame rate and jank

### Debug Layout Issues
1. Inspect element (right-click)
2. Check computed styles
3. Toggle classes to test
4. Use responsive design mode

### Debug State
```tsx
// Add console logs
console.log('State:', state)
console.log('[v0] Debugging:', value)
```

---

## Performance Tips

✅ **Do:**
- Use Next.js Image component
- Lazy load below-the-fold content
- Minimize animations on mobile
- Use CSS transforms instead of layout properties
- Optimize images before uploading

❌ **Avoid:**
- Large uncompressed images
- Too many animations running simultaneously
- Deep component nesting
- Unnecessary re-renders
- Large JavaScript bundles

---

## SEO Checklist

- [ ] Descriptive page title
- [ ] Meta description (160 chars)
- [ ] Heading hierarchy (H1, H2, H3)
- [ ] Alt text for images
- [ ] Semantic HTML elements
- [ ] Schema markup (JSON-LD)
- [ ] Fast page load (< 3s)
- [ ] Mobile responsive
- [ ] Canonical URLs

---

## Getting Help

1. **Check Documentation**
   - README.md - Main guide
   - SETUP_GUIDE.md - Setup steps
   - PROJECT_OVERVIEW.md - Architecture

2. **Search Code Comments**
   - Components have inline documentation
   - Look for `//` and `/*` comments

3. **Test in Browser**
   - Open DevTools (F12)
   - Check Network and Console tabs
   - Use responsive design mode

4. **Online Resources**
   - [Next.js Docs](https://nextjs.org/docs)
   - [React Docs](https://react.dev)
   - [Tailwind Docs](https://tailwindcss.com)
   - [Stack Overflow](https://stackoverflow.com)

---

## That's It! 🎉

You now have everything you need to customize your portfolio. Start with the Quick Reference section above and refer back to the full documentation as needed.

**Happy coding! 🚀**
