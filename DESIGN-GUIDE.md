# 🎨 Quick Start Design Guide

> Get your UI from zero to premium in 5 minutes

---

## 🚀 Instant Premium Look

### Step 1: Apply Base Layout
```jsx
<main className="min-h-screen bg-premium-black">
  <div className="container-premium section-spacing">
    {/* Your content */}
  </div>
</main>
```

### Step 2: Add Background Effects
```jsx
<section className="grid-bg py-32">
  <div className="container-premium">
    <h1 className="text-gradient-accent">
      Your Hero Title
    </h1>
  </div>
</section>
```

### Step 3: Use Premium Components
```jsx
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { AirplaneIcon } from '@/components/ui/Icons';

<Card className="p-8" hover>
  <h3 className="text-2xl font-semibold mb-4">Travel Plan</h3>
  <p className="text-premium-light-secondary mb-6">
    Your AI-powered itinerary
  </p>
  <Button 
    variant="primary" 
    icon={<AirplaneIcon size={20} />}
  >
    Get Started
  </Button>
</Card>
```

---

## 🎭 Copy-Paste Patterns

### Hero Section
```jsx
<section className="grid-bg-large relative overflow-hidden">
  {/* Gradient overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-premium-black" />
  
  <div className="container-premium py-32 relative z-10">
    <div className="max-w-4xl mx-auto text-center space-y-8">
      <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
        Turn messy notes into
        <span className="text-gradient-accent block mt-2">
          perfect travel plans
        </span>
      </h1>
      
      <p className="text-xl text-premium-light-secondary max-w-2xl mx-auto">
        AI-powered travel planning that adapts to any destination.
        No hardcoded rules. Just intelligent organization.
      </p>
      
      <div className="flex gap-4 justify-center">
        <Button variant="primary" size="lg">
          Start Planning
        </Button>
        <Button variant="secondary" size="lg">
          View Demo
        </Button>
      </div>
    </div>
  </div>
</section>
```

### Feature Cards Grid
```jsx
<section className="section-spacing">
  <div className="container-premium">
    <h2 className="text-4xl font-bold text-center mb-16">
      Intelligent Features
    </h2>
    
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature) => (
        <Card key={feature.id} hover glass className="p-8">
          <div className="w-12 h-12 rounded-xl bg-premium-accent/10 flex items-center justify-center mb-4">
            {feature.icon}
          </div>
          <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
          <p className="text-premium-light-secondary">{feature.description}</p>
        </Card>
      ))}
    </div>
  </div>
</section>
```

### Input Form
```jsx
<div className="glass-strong rounded-2xl p-8 max-w-2xl mx-auto">
  <h3 className="text-2xl font-semibold mb-6">Plan Your Trip</h3>
  
  <div className="space-y-4">
    <Input
      label="Destination"
      placeholder="e.g., Tokyo, Japan"
      icon={<MapPinIcon size={20} />}
    />
    
    <Input
      label="Travel Notes"
      placeholder="Paste your messy notes here..."
      multiline
      rows={6}
    />
    
    <Button variant="primary" size="lg" className="w-full">
      Generate Plan
    </Button>
  </div>
</div>
```

### Task Checklist
```jsx
<Card className="p-6">
  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
    <DocumentIcon size={20} className="text-premium-accent" />
    Before Departure
  </h3>
  
  <div className="space-y-3">
    {tasks.map((task) => (
      <label
        key={task.id}
        className="
          flex items-start gap-3 p-3 rounded-lg
          hover:bg-white/5 cursor-pointer
          transition-colors duration-200
        "
      >
        <input
          type="checkbox"
          className="mt-1 w-5 h-5 rounded bg-premium-gray-700 border-white/20"
          checked={task.completed}
        />
        <div className="flex-1">
          <p className={task.completed ? 'line-through text-premium-light-secondary' : ''}>
            {task.title}
          </p>
          {task.priority === 'high' && (
            <Badge variant="error" size="sm" className="mt-1">
              High Priority
            </Badge>
          )}
        </div>
      </label>
    ))}
  </div>
</Card>
```

### Loading State
```jsx
import { LoadingState, CardSkeleton } from '@/components/ui/Loading';

{isLoading ? (
  <div className="space-y-6">
    <CardSkeleton />
    <CardSkeleton />
    <CardSkeleton />
  </div>
) : (
  <div className="space-y-6">
    {data.map(item => <Card>{item}</Card>)}
  </div>
)}
```

### Toast Notifications
```jsx
import { useToast, ToastContainer } from '@/components/ui/Toast';

function MyComponent() {
  const { toasts, removeToast, success, error } = useToast();
  
  const handleSubmit = async () => {
    try {
      await generatePlan();
      success('Travel plan generated successfully!');
    } catch (err) {
      error('Failed to generate plan. Please try again.');
    }
  };
  
  return (
    <>
      <Button onClick={handleSubmit}>Generate</Button>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  );
}
```

---

## 🎨 Color Usage Guide

### When to Use Each Color

#### Premium Accent (#0071e3)
- ✅ Primary CTAs
- ✅ Active states
- ✅ Links
- ✅ Focus rings
- ❌ Body text
- ❌ Large backgrounds

#### Premium Gold (#d4af37)
- ✅ Premium features
- ✅ Special highlights
- ✅ Badges for VIP items
- ❌ Buttons
- ❌ Error states

#### Success Green (#30d158)
- ✅ Completed tasks
- ✅ Success messages
- ✅ Confirmation badges
- ❌ Primary actions

#### Error Red (#ff453a)
- ✅ Error messages
- ✅ Destructive actions
- ✅ Urgent warnings
- ❌ Regular text

---

## 📏 Spacing Quick Reference

```jsx
// Container padding
<div className="px-6 md:px-12 lg:px-16">      // Responsive container
<div className="py-20 md:py-32">              // Section spacing

// Card internal spacing
<Card className="p-6 md:p-8">                 // Standard card
<Card className="p-8 md:p-12">                // Large card

// Element spacing
<div className="space-y-4">                   // Small gaps (forms)
<div className="space-y-6">                   // Medium gaps (cards)
<div className="space-y-12">                  // Large gaps (sections)

// Grid gaps
<div className="grid gap-4">                  // Tight grid
<div className="grid gap-6">                  // Standard grid
<div className="grid gap-8">                  // Spacious grid
```

---

## ✨ Animation Cookbook

### Fade In on Page Load
```jsx
<div className="animate-fade-in">
  Content fades in
</div>
```

### Stagger Children Animation
```jsx
<div className="space-y-4">
  {items.map((item, index) => (
    <div
      key={item.id}
      className="animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {item.content}
    </div>
  ))}
</div>
```

### Hover Lift Effect
```jsx
<div className="
  transition-all duration-300
  hover:-translate-y-2
  hover:shadow-xl
">
  Lifts on hover
</div>
```

### Button Press Effect
```jsx
<button className="
  transition-transform duration-150
  active:scale-95
">
  Press me
</button>
```

### Floating Element
```jsx
<div className="animate-float">
  Gently floats
</div>
```

### Loading Pulse
```jsx
<div className="animate-pulse bg-premium-gray-700 rounded h-8" />
```

---

## 📱 Mobile Optimization

### Responsive Text
```jsx
<h1 className="text-4xl md:text-5xl lg:text-7xl">
  Responsive Heading
</h1>

<p className="text-base md:text-lg">
  Readable on all devices
</p>
```

### Responsive Grid
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Stacks on mobile, 2 cols on tablet, 3 on desktop */}
</div>
```

### Mobile-First Padding
```jsx
<section className="px-4 md:px-8 lg:px-16 py-12 md:py-20 lg:py-32">
  {/* Progressive spacing */}
</section>
```

### Hide on Mobile
```jsx
<div className="hidden md:block">
  Desktop only
</div>

<div className="md:hidden">
  Mobile only
</div>
```

---

## 🎯 Performance Tips

### 1. Lazy Load Images
```jsx
import Image from 'next/image';

<Image
  src="/globe.png"
  alt="Globe"
  width={500}
  height={500}
  loading="lazy"
/>
```

### 2. Optimize Animations
```jsx
// ✅ Good - Uses GPU acceleration
<div className="transition-transform duration-300 hover:scale-105" />

// ❌ Bad - Causes repaints
<div className="transition-all duration-300 hover:width-full" />
```

### 3. Conditional Rendering
```jsx
// ✅ Good
{isVisible && <ExpensiveComponent />}

// ❌ Bad
<div className={isVisible ? 'block' : 'hidden'}>
  <ExpensiveComponent />
</div>
```

### 4. Debounce Inputs
```jsx
import { useState, useCallback } from 'react';
import { debounce } from 'lodash';

const debouncedSearch = useCallback(
  debounce((value) => performSearch(value), 300),
  []
);

<Input onChange={(e) => debouncedSearch(e.target.value)} />
```

---

## 🏆 Hackathon Checklist

### Visual Polish ✨
- [ ] Add background grid to hero section
- [ ] Apply glass effect to modals/overlays
- [ ] Use hover effects on all cards
- [ ] Add loading skeletons
- [ ] Implement smooth page transitions
- [ ] Add micro-interactions to buttons

### UX Essentials 👆
- [ ] Test all forms on mobile
- [ ] Add error states to inputs
- [ ] Show loading states during API calls
- [ ] Implement toast notifications
- [ ] Add keyboard shortcuts (Esc to close, etc.)
- [ ] Test with screen reader

### Performance ⚡
- [ ] Lazy load below-the-fold images
- [ ] Debounce search inputs
- [ ] Use Next.js Image component
- [ ] Minimize animation on low-end devices
- [ ] Test on slow 3G connection

### Accessibility ♿
- [ ] All buttons have visible focus states
- [ ] Color contrast ratio > 4.5:1
- [ ] All images have alt text
- [ ] Modals trap focus
- [ ] Forms have proper labels

---

## 📚 Component Import Cheatsheet

```jsx
// Buttons
import Button from '@/components/ui/Button';

// Inputs
import Input from '@/components/ui/Input';

// Cards
import Card, { CardHeader, CardBody, CardFooter } from '@/components/ui/Card';

// Badges
import Badge from '@/components/ui/Badge';

// Icons
import {
  AirplaneIcon,
  GlobeIcon,
  CheckIcon,
  // ... more
} from '@/components/ui/Icons';

// Loading
import {
  LoadingSpinner,
  LoadingDots,
  LoadingState,
  CardSkeleton,
} from '@/components/ui/Loading';

// Modals
import Modal, { ConfirmModal } from '@/components/ui/Modal';

// Toasts
import { useToast, ToastContainer } from '@/components/ui/Toast';
```

---

**🎨 Happy designing! Build something beautiful. 🚀**
