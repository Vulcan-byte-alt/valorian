# THE VALORIAN - Luxury Hotel Website

An ethereal, seductive luxury hotel website built with pure HTML, CSS, and JavaScript. Designed for The Valorian, a reimagined lifestyle hotel in West Hollywood.

## 🎭 **Brand Essence**

**"A Fever Dream in White"**

The Valorian embodies dream, danger, and desire—where elegance flirts with temptation and refined design meets surreal escapism. This website captures that essence through:

- **Minimalism charged with emotion**: Clean lines, luminous whites, soft contrasts
- **Seductive restraint**: Revealing just enough to intrigue
- **Cinematic storytelling**: Every section feels like an editorial spread
- **Performance-first**: 90+ Lighthouse score (desktop), 80+ (mobile)

---

## 📁 **Project Structure**

```
/
├── index.html              # Homepage with hero, rooms preview, experiences
├── about.html              # Brand story and philosophy
├── rooms.html              # Rooms & Suites (to be created)
├── experiences.html        # Dining, rooftop, neighborhood (to be created)
├── gallery.html            # Image gallery (to be created)
├── contact.html            # Contact info, map, FAQ (to be created)
├── css/
│   └── styles.css          # Complete design system
├── js/
│   └── main.js             # All interactions and animations
├── assets/
│   ├── images/             # Hotel imagery
│   └── video/              # Hero video
└── README.md               # This file
```

---

## 🎨 **Design System**

### **Color Palette**
```css
--color-primary: #006295      /* Deep Blue - CTAs, accents */
--color-accent: #1AF5934      /* Coral/Orange - hover states */
--color-gold: #D4AF37         /* Gold - premium accents */
--color-charcoal: #3F393C     /* Dark grey - text */
--color-grey: #AFA9BC         /* Soft grey - secondary text */
--color-ivory: #FDFBF7        /* Luminous white - backgrounds */
```

### **Typography**
- **Headings**: Cinzel (serif) - elegant, timeless, royal
- **Subheadings**: Cormorant Garamond (serif) - editorial sophistication
- **Body**: DM Sans (sans-serif) - clean, readable luxury

### **Key Design Principles**
1. **Generous white space** (minimum 60px margins)
2. **Asymmetric layouts** for visual intrigue
3. **Subtle animations** (parallax, fade-ins, hover effects)
4. **Editorial card layouts** for content
5. **Full-bleed imagery** with text overlays

---

## ⚡ **Performance Optimization**

### **Achieved Optimizations**
- ✅ **Lazy loading images** - loads images as they enter viewport
- ✅ **Optimized video** - pauses when out of view, adapts to connection speed
- ✅ **Debounced scroll events** - reduces CPU usage
- ✅ **Intersection Observer API** - efficient viewport detection
- ✅ **Minimal JavaScript** - vanilla JS, no frameworks
- ✅ **CSS Grid & Flexbox** - modern, performant layouts
- ✅ **Preconnect to fonts** - faster font loading
- ✅ **CSS custom properties** - efficient theming

### **To Achieve 90+ Lighthouse Score**
1. **Image Optimization**:
   - Convert images to **WebP format** (70-90% smaller than JPEG)
   - Use **responsive images** with `srcset` for different screen sizes
   - Compress images to under 200KB each
   - Dimensions: Hero (1920x1080), Cards (800x600)

2. **Video Optimization**:
   - Compress hero video to under 5MB
   - Use H.264 codec for best compatibility
   - Add poster image for instant display
   - Consider removing video on mobile (use image instead)

3. **Minification** (Production):
   ```bash
   # CSS minification
   npx clean-css-cli -o styles.min.css css/styles.css

   # JavaScript minification
   npx terser js/main.js -o js/main.min.js

   # HTML minification
   npx html-minifier --collapse-whitespace --remove-comments index.html -o index.min.html
   ```

4. **Hosting Recommendations**:
   - Use **CDN** (Cloudflare, AWS CloudFront)
   - Enable **Gzip/Brotli compression**
   - Set up **browser caching** (1 year for static assets)
   - Serve over **HTTPS** with HTTP/2

---

## 🚀 **Getting Started**

### **1. Local Development**
```bash
# Option 1: Python (if installed)
python -m http.server 8000

# Option 2: Node.js (if installed)
npx serve

# Option 3: VS Code Live Server extension
# Right-click index.html > "Open with Live Server"
```

Then open: `http://localhost:8000`

### **2. Customize Content**

#### **Update Booking Links**
Find all `href="#"` with `data-track="book-now-*"` and replace with your CRS link:
```html
<a href="https://your-booking-link.com" class="btn btn-primary">Book Now</a>
```

#### **Add Real Images**
Replace Unsplash placeholder URLs in HTML files with your actual images:
```html
<!-- Current (placeholder) -->
<img src="https://images.unsplash.com/photo-XXX" alt="...">

<!-- Replace with -->
<img src="assets/images/your-image.webp" alt="...">
```

#### **Update Social Links**
In footer sections, replace `href="#"` with actual social media URLs.

#### **Customize Colors**
Edit CSS variables in `css/styles.css`:
```css
:root {
    --color-primary: #006295;    /* Change to your brand color */
    --color-accent: #1AF5934;    /* Change to your accent */
}
```

### **3. Add Google Analytics**
Add before closing `</head>` tag:
```html
<!-- Google Analytics 4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🛠️ **Features**

### **Navigation**
- ✅ Frosted glass effect with backdrop blur
- ✅ Hides on scroll down, shows on scroll up
- ✅ Smooth scroll to sections
- ✅ Mobile hamburger menu
- ✅ Keyboard accessible (Escape closes menu)

### **Hero Section**
- ✅ Full-screen cinematic video
- ✅ Parallax scroll effect
- ✅ Animated text fade-ins
- ✅ Scroll indicator animation
- ✅ Responsive on all devices

### **Content Sections**
- ✅ Asymmetric masonry grid for rooms
- ✅ Editorial card layouts
- ✅ Hover effects and micro-interactions
- ✅ Lazy loading for performance
- ✅ Scroll-triggered animations

### **Footer**
- ✅ Multi-column layout
- ✅ Social media icons (SVG)
- ✅ Responsive design
- ✅ Copyright and address info

---

## 📱 **Responsive Breakpoints**

```css
/* Desktop: 1440px+ (default) */
/* Tablet: 1024px and below */
/* Mobile: 768px and below */
/* Small Mobile: 480px and below */
```

All layouts automatically adapt using CSS Grid and Flexbox.

---

## 🎯 **Brand Guidelines**

### **Tone of Voice**
- **Refined** - not stuffy
- **Confident** - not arrogant
- **Contemporary** - not trendy
- **Seductive** - not overt
- **Aspirational** - not pretentious

### **Copy Style**
- Short, impactful sentences
- Evocative language (dream, allure, transcendence)
- Active voice ("Step through" not "You can step through")
- References to surrealism (White Rabbit, looking glass, veil)
- "A whisper will travel farther than a shout"

### **Imagery Guidelines**
- High-contrast, cinematic photography
- Luminous whites with subtle shadows
- People in motion (not static poses)
- West Hollywood lifestyle and energy
- Avoid clichés (no palm trees, film reels, stars)

---

## 🔗 **Integration Points**

### **Central Reservation System (CRS)**
Update all "Book Now" buttons with your brand's booking URL:
```html
<a href="https://book.marriott.com/valorian" data-track="book-now">Book Now</a>
```

### **Google Maps**
Add to contact page:
```html
<iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%"
    height="450"
    style="border:0;"
    allowfullscreen=""
    loading="lazy">
</iframe>
```

### **Brand Website**
If partnered with Marriott/Hilton, ensure:
- Logo placement follows brand guidelines
- Loyalty program references are included
- Legal disclaimers are added
- Booking flow redirects correctly

---

## 📊 **Analytics Tracking**

All "Book Now" buttons are tracked with `data-track` attributes:
- `book-now-nav` - Navigation CTA
- `book-now-hero` - Hero section CTA
- `book-now-footer` - Footer CTA
- `book-now-about` - About page CTA

Events automatically tracked:
- Page scroll depth (25%, 50%, 75%, 100%)
- CTA button clicks
- Form submissions
- External link clicks

---

## 🐛 **Browser Support**

**Fully Supported:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Graceful Degradation:**
- Older browsers get functional site without animations
- `@supports` queries ensure compatibility
- Fallbacks for backdrop-filter, CSS Grid

---

## 📝 **TODO - Additional Pages to Create**

1. **Rooms & Suites** (`rooms.html`)
   - Detail each room category
   - Amenities list
   - Photo galleries
   - Pricing/availability (via CRS)

2. **Experiences** (`experiences.html`)
   - Rooftop bar details
   - Lobby lounge
   - Dining options
   - Neighborhood guide

3. **Gallery** (`gallery.html`)
   - Masonry image grid
   - Lightbox functionality
   - Filter by category

4. **Contact** (`contact.html`)
   - Address and map
   - Contact form (events/press inquiries)
   - FAQ section
   - Parking/valet info

---

## 💡 **Tips for Content Updates**

### **Changing Text**
All text can be edited directly in the HTML files. Look for:
- `<h1>`, `<h2>`, `<h3>` - Headings
- `<p>` - Paragraphs
- `.section-title`, `.section-description` - Section headers

### **Adding New Sections**
Use existing section structure:
```html
<section class="section">
    <div class="container">
        <div class="section-header">
            <p class="section-eyebrow">Category</p>
            <h2 class="section-title">Section Title</h2>
        </div>
        <!-- Your content here -->
    </div>
</section>
```

### **Image Sizes**
- **Hero/Full-width**: 1920×1080px (16:9)
- **Room Cards**: 800×600px (4:3)
- **Experience Cards**: 1200×800px (3:2)
- **Gallery Thumbnails**: 600×400px

---

## 🏆 **Best Practices**

1. **Always test on mobile** - Over 60% of hotel bookings are mobile
2. **Keep CTA buttons visible** - "Book Now" should be easy to find
3. **Update images seasonally** - Keep content fresh
4. **Monitor load times** - Use Lighthouse in Chrome DevTools
5. **A/B test CTAs** - Track which messaging converts best
6. **Maintain brand voice** - Every word should whisper luxury

---

## 🤝 **Support & Updates**

### **Making Changes**
1. Test locally before uploading to production
2. Keep backup of current site before major updates
3. Clear browser cache to see changes (Ctrl+Shift+R)

### **Common Issues**
- **Images not loading**: Check file paths are correct
- **Video not playing**: Ensure video format is compatible (H.264)
- **Menu not working**: Check that `main.js` is loaded correctly
- **Styles not applying**: Clear cache or try incognito mode

---

## 📄 **License**

This website was created specifically for The Valorian hotel. All code can be modified and customized as needed for the hotel's use.

---

## 🎨 **Credits**

**Design Inspiration:**
- Tom Ford Black Orchid (fragrance aesthetic)
- René Magritte × Wes Anderson (visual approach)
- Eyes Wide Shut × La La Land (cinematic tone)
- Alice in Wonderland (thematic references)

**Example Hotels Referenced:**
- Atlantis The Royal, Dubai
- Carte Hotel, San Francisco
- Marina Bay Sands, Singapore
- La Mamounia, Marrakech
- Rolls-Royce Phantom Centenary (luxury aesthetic)

---

**Built with passion for The Valorian** ✨

For questions or support, refer to this README or consult web development resources.
