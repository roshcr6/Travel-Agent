# 🎨 Design Assets & Resources

> Premium visual assets and icon libraries for TripStruct AI

---

## 📦 Included Assets

### Icon Library
Located in: `src/components/ui/Icons.tsx`

**Available Icons** (16 total):
- `AirplaneIcon` - Travel & flights
- `GlobeIcon` - Destinations & worldwide
- `CheckIcon` - Completed tasks
- `CalendarIcon` - Dates & scheduling
- `ClockIcon` - Time & urgency
- `MapPinIcon` - Locations
- `DocumentIcon` - Paperwork & docs
- `CreditCardIcon` - Payments
- `StarIcon` - Highlights & favorites
- `AlertIcon` - Warnings & errors
- `SparklesIcon` - AI & magic
- `FilterIcon` - Sorting & filtering
- `SendIcon` - Submit actions
- `LoadingIcon` - Processing states
- `ChevronDownIcon` - Dropdowns
- `ChevronRightIcon` - Navigation

**Usage**:
```jsx
import { AirplaneIcon } from '@/components/ui/Icons';

<AirplaneIcon className="text-premium-accent" size={24} />
```

---

## 🌐 Recommended Free Resources

### Icons & Illustrations

#### 1. **Heroicons** (Currently Used)
- **URL**: https://heroicons.com
- **Style**: Outline icons, 2px stroke
- **License**: MIT
- **Perfect for**: UI elements, buttons, navigation
- **Integration**: Already included in codebase

#### 2. **Lucide Icons**
- **URL**: https://lucide.dev
- **Style**: Clean, modern outlines
- **License**: ISC
- **Size**: 1300+ icons
- **Installation**: 
  ```bash
  npm install lucide-react
  ```

#### 3. **Font Awesome Free**
- **URL**: https://fontawesome.com/icons
- **Style**: Solid & outline
- **License**: CC BY 4.0
- **Size**: 2000+ free icons
- **Installation**:
  ```bash
  npm install @fortawesome/react-fontawesome @fortawesome/free-solid-svg-icons
  ```

#### 4. **unDraw** (Illustrations)
- **URL**: https://undraw.co
- **Style**: Customizable SVG illustrations
- **License**: Open source
- **Perfect for**: Landing page graphics, empty states
- **Features**: Color customization, no attribution required

#### 5. **Humaaans** (People Illustrations)
- **URL**: https://www.humaaans.com
- **Style**: Mix-and-match characters
- **License**: CC BY 4.0
- **Perfect for**: User personas, onboarding screens

---

### Stock Photography

#### 1. **Unsplash**
- **URL**: https://unsplash.com
- **License**: Free to use
- **Best for**: Destination images, travel photography
- **Quality**: High resolution, professional
- **API**: Available (requires key)
- **Setup**:
  ```env
  UNSPLASH_ACCESS_KEY=your_key_here
  ```

#### 2. **Pexels**
- **URL**: https://www.pexels.com
- **License**: Free to use
- **Best for**: Travel, nature, city landscapes
- **Quality**: Curated, high quality
- **API**: Free, no key required

---

### Color Palettes

#### 1. **Coolors** (Recommended)
- **URL**: https://coolors.co
- **Features**: 
  - Generate from image
  - Adjust hue/saturation
  - Export to CSS/Tailwind
  - Accessibility checker
- **Usage**: Create complementary palettes for theming

#### 2. **Adobe Color**
- **URL**: https://color.adobe.com
- **Features**:
  - Color wheel
  - Trending palettes
  - Accessibility tools
- **Best for**: Professional color schemes

#### 3. **Material Design Color Tool**
- **URL**: https://material.io/resources/color
- **Features**:
  - Automatic palette generation
  - Contrast checker
  - Preview on components
- **Best for**: Ensuring accessible color combinations

---

### Typography

#### 1. **Google Fonts**
- **URL**: https://fonts.google.com
- **Current fonts**: Inter, SF Pro Display (system)
- **Recommended alternatives**:
  - **Inter** - Modern, clean (currently used)
  - **Poppins** - Geometric, friendly
  - **Manrope** - Round, professional
  - **DM Sans** - Clean, versatile

#### 2. **Font Pair**
- **URL**: https://www.fontpair.co
- **Purpose**: Find complementary font combinations
- **Best for**: Heading + body pairings

#### 3. **Fontjoy**
- **URL**: https://fontjoy.com
- **Purpose**: AI-powered font pairing
- **Features**: Generate balanced combinations

---

## 🎨 Design Tools Integration

### Figma (Recommended)
- **URL**: https://figma.com
- **Usage**: 
  - Design mockups
  - Create prototypes
  - Collaborate with team
- **Plugins**:
  - Unsplash (images)
  - Iconify (icons)
  - Stark (accessibility)
  - Content Reel (placeholder content)

### Figma Community Resources
- **TripStruct AI Design Kit** (create your own!)
- Apple Design Resources
- Material Design Kit
- Tailwind CSS Plugin

---

## 📥 How to Add New Icons

### Method 1: Using Existing Libraries

```bash
# Install Lucide (recommended for consistency)
npm install lucide-react

# Usage
import { Plane, Globe2, MapPin } from 'lucide-react';

<Plane className="w-6 h-6 text-premium-accent" />
```

### Method 2: Custom SVG Icons

1. **Find SVG** from Heroicons, Feather Icons, etc.
2. **Add to Icons.tsx**:

```tsx
export const CustomIcon = ({ className = "", size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* SVG paths here */}
  </svg>
);
```

3. **Use in components**:

```jsx
import { CustomIcon } from '@/components/ui/Icons';
```

---

## 🖼️ Image Optimization

### Next.js Image Component

```jsx
import Image from 'next/image';

<Image
  src="/images/destination.jpg"
  alt="Tokyo skyline"
  width={800}
  height={600}
  quality={85}
  loading="lazy"
  placeholder="blur"
  blurDataURL="data:image/..." // Optional
/>
```

### Image Formats
- **WebP**: Primary format (smaller, modern browsers)
- **JPEG**: Fallback (universal support)
- **SVG**: Icons and illustrations
- **PNG**: Transparency needed

### Recommended Sizes
- **Hero images**: 1920x1080px
- **Card images**: 800x600px
- **Thumbnails**: 400x300px
- **Icons**: 24x24px, 48x48px, 96x96px

---

## 🎬 Animation Resources

### Framer Motion (Installed)
```jsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Animated content
</motion.div>
```

### LottieFiles
- **URL**: https://lottiefiles.com
- **Format**: JSON animations
- **Library**: `lottie-react`
- **Perfect for**: Loading animations, success states
- **Installation**:
  ```bash
  npm install lottie-react
  ```

---

## 🌍 3D Assets (Globe)

### React Three Fiber (Installed)
- **Purpose**: Render 3D globe
- **Performance**: GPU-accelerated
- **Controls**: Interactive rotation

### Alternative 3D Libraries
- **Three.js Globe** - https://github.com/vasturiano/three-globe
- **Cesium.js** - Full 3D globe with data layers
- **D3.js Globe** - 2D/3D hybrid

---

## 📋 Asset Checklist for Hackathon

### Essential
- [ ] Logo (SVG format)
- [ ] Favicon (16x16, 32x32, 192x192, 512x512)
- [ ] OG image (1200x630px for social sharing)
- [ ] Hero background image
- [ ] 3-5 destination stock photos

### Nice to Have
- [ ] Loading animation (Lottie or GIF)
- [ ] Success/error state illustrations
- [ ] Empty state graphics
- [ ] Team photos
- [ ] Demo video thumbnail

---

## 🔗 Quick Access Links

### Icons
- Heroicons: https://heroicons.com
- Lucide: https://lucide.dev
- Font Awesome: https://fontawesome.com
- Feather Icons: https://feathericons.com

### Illustrations
- unDraw: https://undraw.co
- Humaaans: https://www.humaaans.com
- Storyset: https://storyset.com
- OpenDoodles: https://www.opendoodles.com

### Photos
- Unsplash: https://unsplash.com
- Pexels: https://www.pexels.com
- Pixabay: https://pixabay.com

### Colors
- Coolors: https://coolors.co
- Adobe Color: https://color.adobe.com
- Paletton: https://paletton.com

### Fonts
- Google Fonts: https://fonts.google.com
- Font Pair: https://www.fontpair.co
- Fontjoy: https://fontjoy.com

---

## 💡 Pro Tips

1. **Consistency is key** - Use same icon style throughout (outline vs solid)
2. **Optimize everything** - Compress images before adding to project
3. **SVG over PNG** - For icons and simple graphics
4. **Use placeholders** - During development, use placeholder services:
   - https://via.placeholder.com
   - https://picsum.photos
5. **Test dark mode** - All assets should work on dark backgrounds
6. **Respect licenses** - Always check license for commercial/hackathon use

---

**🎨 Build something beautiful! 🚀**
