# 📦 Project Structure

```
stephen-curry-tribute/
│
├── 📄 index.html                    # Main HTML file - Entry point
│
├── 📁 css/                          # Stylesheets
│   ├── style-new.css               # Main styles and layout
│   ├── warriors-enhanced.css       # Warriors theme and enhancements
│   ├── mobile-optimized.css        # Mobile-specific optimizations
│   └── style.css                   # Legacy styles (backup)
│
├── 📁 js/                           # JavaScript files
│   ├── script-new.js               # Main JavaScript logic
│   ├── warriors-enhanced.js        # Enhanced animations and effects
│   ├── mobile-optimized.js         # Mobile performance optimizations
│   └── script.js                   # Legacy script (backup)
│
├── 📁 images/                       # Image assets
│   ├── logo gsw.jpg                # Warriors logo
│   ├── curry *.jpg                 # Various Curry photos
│   └── transform-icon.ico          # Favicon
│
├── 📁 .vscode/                      # VS Code settings (gitignored)
│
├── 📄 README.md                     # Main documentation (EN/PT)
├── 📄 QUICKSTART.md                 # Quick GitHub upload guide
├── 📄 DEPLOYMENT.md                 # Detailed deployment guide
├── 📄 CONTRIBUTING.md               # Contribution guidelines
├── 📄 LICENSE                       # MIT License
└── 📄 .gitignore                    # Git ignore rules

```

## 📊 File Sizes Overview

| File | Purpose | Load Priority |
|------|---------|---------------|
| `index.html` | Main structure | Critical |
| `style-new.css` | Base styles | Critical |
| `warriors-enhanced.css` | Theme enhancement | High |
| `mobile-optimized.css` | Mobile optimization | High (mobile only) |
| `script-new.js` | Core functionality | High |
| `warriors-enhanced.js` | Animations | Medium |
| `mobile-optimized.js` | Mobile tweaks | Medium (mobile only) |

## 🎯 Load Order

The HTML loads files in this order:

1. **Google Fonts** (Oswald, Inter)
2. **Bootstrap CSS** (CDN)
3. **Font Awesome** (CDN)
4. **Custom CSS** (style-new → warriors-enhanced → mobile-optimized)
5. **jQuery** (CDN)
6. **Bootstrap JS** (CDN)
7. **Custom JS** (mobile-optimized → script-new → warriors-enhanced)

## 🔧 CSS Architecture

```
mobile-optimized.css (Mobile-first, overwrites for <768px)
         ↑
warriors-enhanced.css (Visual enhancements)
         ↑
style-new.css (Base styles and layout)
```

## 📱 Responsive Breakpoints

| Breakpoint | Target | File |
|------------|--------|------|
| `< 400px` | Small phones | mobile-optimized.css |
| `< 768px` | Phones/tablets | mobile-optimized.css |
| `481px - 768px` | Large phones | warriors-enhanced.css |
| `> 768px` | Tablets/Desktop | style-new.css |
| `> 991px` | Desktop | style-new.css |

## 🎨 CSS Custom Properties

Defined in `:root`:

```css
/* Warriors Colors */
--warriors-blue: #006BB6
--warriors-yellow: #FFC72C
--warriors-dark: #000000

/* Common */
--yellow: #FFC72C
--blue: #1D428A
--white: #FFFFFF
--vh: 1vh (dynamic viewport height)
```

## 🚀 Performance Features

### CSS Optimizations
- Mobile-first approach
- Media queries for responsive design
- Reduced animation complexity on mobile
- Hardware-accelerated transforms
- Optimized transitions (0.6s-1.5s)

### JavaScript Optimizations
- Intersection Observer for lazy loading
- RequestAnimationFrame for smooth animations
- Passive event listeners
- Debounced resize handlers
- Conditional loading (desktop vs mobile)

### General
- CDN resources (Bootstrap, Font Awesome, jQuery)
- Minimal external dependencies
- Optimized image loading
- Semantic HTML structure

## 📋 Page Sections

1. **Header/Navigation** - Fixed navigation bar
2. **Hero Section** - Main introduction with images
3. **Partners Banner** - Animated sponsor logos
4. **Latest Work** - Featured career moments
5. **About Section** - Biography and stats
6. **Gallery** - Photo collection
7. **GIF Showcase** - Animated highlights
8. **MVP Unanimous** - 2016 MVP season highlight
9. **Curiosities** - Interesting facts
10. **Impact** - Cultural influence
11. **Achievements** - Championships and records
12. **Highlights** - Video highlights
13. **Contact** - Social media links
14. **Footer** - Copyright and credits

## 🎯 Key Features by File

### index.html
- Semantic HTML5 structure
- Optimized meta tags
- Accessible markup
- Structured sections

### style-new.css
- Base layout and grid
- Typography system
- Color scheme
- Core animations

### warriors-enhanced.css
- Advanced effects
- Gradient overlays
- Glow effects
- Theme consistency

### mobile-optimized.css
- Mobile layouts
- Touch optimizations
- Performance tweaks
- Responsive adjustments

### script-new.js
- Smooth scrolling
- Section animations
- Mobile menu toggle
- Scroll-to-top

### warriors-enhanced.js
- Page loader
- Parallax effects
- Hover animations
- Dynamic effects

### mobile-optimized.js
- Mobile detection
- Performance optimizations
- Touch event handling
- Lazy loading

## 📦 Dependencies (CDN)

- **Bootstrap 5.3.0** - Grid and utilities
- **Font Awesome 6.4.0** - Icons
- **jQuery 3.6.0** - DOM manipulation
- **Google Fonts** - Oswald & Inter

## 🔐 Security Notes

- ✅ No sensitive data
- ✅ No API keys
- ✅ All external resources from trusted CDNs
- ✅ Static site (no backend)
- ✅ No user data collection

## 🌍 Browser Support

- ✅ Chrome/Edge (90+)
- ✅ Firefox (88+)
- ✅ Safari (14+)
- ✅ Opera (76+)
- ✅ Mobile browsers (iOS 14+, Android 8+)

## 📊 Performance Metrics (Target)

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.0s
- **Cumulative Layout Shift**: < 0.1

## 🎨 Design System

### Typography
- **Headings**: Oswald, Bold, Uppercase
- **Body**: Inter, Regular/Medium
- **Size Scale**: 14px - 120px

### Colors
- **Primary**: #006BB6 (Warriors Blue)
- **Accent**: #FFC72C (Warriors Yellow)
- **Background**: #000814 (Dark Blue)
- **Text**: #FFFFFF (White)

### Spacing
- **Base Unit**: 16px
- **Scale**: 8px, 16px, 24px, 32px, 48px, 64px

## 🔄 Update Guidelines

When updating:
1. Test on multiple devices
2. Check responsive breakpoints
3. Verify animations on mobile
4. Test loading performance
5. Update README if needed

---

**Project Structure documented and ready for GitHub! 🎉**
