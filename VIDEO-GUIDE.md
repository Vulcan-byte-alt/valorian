# 📹 **VIDEO SETUP GUIDE FOR THE VALORIAN**

## 🎬 **WHERE TO FIND THE VIDEO**

### **Go to Pexels.com** (Free stock videos)

### **Search Terms** (Try these in order):

1. **"luxury hotel lobby"** ⭐ BEST
   - Look for: Elegant, light-filled spaces, minimal movement

2. **"modern architecture white"**
   - Look for: Clean lines, bright interiors

3. **"boutique hotel entrance"**
   - Look for: Sophisticated exterior shots

4. **"luxury interior minimalist"**
   - Look for: Contemporary, upscale spaces

5. **"hotel cinematic"**
   - Look for: Slow motion, editorial feel

---

## ✅ **VIDEO REQUIREMENTS**

### **Technical Specs:**
- **Resolution**: 1920×1080 (Full HD) minimum
- **Duration**: 10-30 seconds (shorter is better for file size)
- **Format**: MP4
- **Orientation**: Landscape (horizontal)
- **File Size**: Under 10MB (compress if needed)

### **Style Requirements:**
- ✅ **Slow motion** - Cinematic, deliberate movement
- ✅ **Light & airy** - White, ivory, neutral tones
- ✅ **Minimal movement** - Subtle, not frenetic
- ✅ **High quality** - Sharp, professional
- ✅ **Modern aesthetic** - Contemporary, not dated

### **Avoid:**
- ❌ Dark, moody footage
- ❌ Fast-paced action
- ❌ Busy, cluttered scenes
- ❌ Low quality/grainy footage
- ❌ People-focused (background presence OK)

---

## 💾 **WHERE TO SAVE**

### **File Location:**
```
/mnt/d/Websites/Valorian Luxury Hotel/assets/video/hero-video.mp4
```

### **OR Simply:**
Drag and drop into: `assets/video/` folder
Rename to: `hero-video.mp4`

---

## 🎨 **WHAT YOU'LL SEE**

Once you add the video, the hero section will have:

### **1. Centered Content Inset** 🖼️
- Frosted glass panel in the center
- `backdrop-filter: blur(20px)` - Elegant blur effect
- White border (1px, 15% opacity)
- Padding: 80px (generous breathing room)

### **2. Video Background** 📹
- Full-screen video (85vh height)
- Subtle dark gradient overlay (15-35% opacity)
- Auto-play, muted, looping
- Fallback poster image if video fails

### **3. Typography** ✍️
- All text centered
- Eyebrow: "West Hollywood, California"
- Title: "A Quiet Confidence" (2 lines)
- Subtitle: One elegant sentence
- Button: "Reserve Your Stay" (medium size)

---

## 🧪 **TEST IT**

### **Before Video:**
```bash
python -m http.server 8000
```
Open: `http://localhost:8000/index-minimal.html`

You'll see: Poster image (Unsplash placeholder)

### **After Adding Video:**
1. Download from Pexels
2. Save to `assets/video/hero-video.mp4`
3. Refresh browser
4. Video should auto-play!

---

## 🎯 **RECOMMENDED VIDEOS FROM PEXELS**

Here are specific search results to try:

1. Search: **"luxury hotel lobby"**
   - Look for videos by: "Mikhail Nilov", "Kelly Lacy"
   - Filter: HD or 4K
   - Duration: 10-20 seconds

2. Search: **"modern hotel interior"**
   - Look for: Bright, contemporary spaces
   - Slow panning shots work great

3. Search: **"architecture white"**
   - Look for: Clean, minimal buildings
   - Light-filled spaces

---

## 💡 **PRO TIPS**

### **If Video is Too Large (>10MB):**
Compress it using:
- **Online**: cloudconvert.com (MP4 → MP4, reduce quality to 80%)
- **Mac**: QuickTime → Export → 1080p
- **Windows**: HandBrake (free app)

### **If Video is Too Dark:**
- Increase the overlay opacity in CSS
- Or choose a lighter video

### **If Video is Too Busy:**
- The blur effect will help calm it down
- Increase `backdrop-filter: blur()` value

---

## 📐 **CURRENT HERO SETUP**

```css
Hero Content Inset:
├── Background: rgba(255, 255, 255, 0.08) (8% white)
├── Backdrop-filter: blur(20px) (frosted glass)
├── Border: 1px solid rgba(255, 255, 255, 0.15)
├── Padding: 80px 60px
├── Max-width: 800px
└── Centered: justify-content: center
```

---

## ✨ **THE EFFECT**

Your hero will look like:
- **Background**: Cinematic video playing
- **Foreground**: Elegant frosted glass panel
- **Text**: Centered, refined typography
- **Feeling**: Sophisticated, editorial, minimal

Think: **Apple keynote slides** or **high-end fashion lookbooks**

---

## 🚀 **NEXT STEPS**

1. ✅ Go to Pexels.com
2. ✅ Search "luxury hotel lobby"
3. ✅ Download 1920×1080 MP4
4. ✅ Save to `assets/video/hero-video.mp4`
5. ✅ Refresh `index-minimal.html`
6. ✅ Enjoy the cinematic hero! 🎬

---

**Once video is in place, we'll move on to the Rooms section!** ✨
