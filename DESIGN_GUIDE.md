# 🎨 QuizMaster - Visual Design Guide

## 🏠 HOME SCREEN LAYOUT

```
┌─────────────────────────────────────────────────────────────┐
│  🎯 QuizMaster                                    🌙        │  ← Header (Sticky)
└─────────────────────────────────────────────────────────────┘
│                                                               │
│           Challenge Your Mind                                 │  ← Hero Title
│     Test your knowledge across multiple categories           │  ← Subtitle
│                                                               │
│  ┌──────────────────┐      ┌──────────────────┐             │
│  │ [Purple Accent]  │      │ [Green Accent]   │             │
│  │      ➕          │      │      🔬          │             │
│  │  Mathematics     │      │    Science       │             │
│  │ 📝 10 Q | ⏱️ 30s │      │ 📝 10 Q | ⏱️ 30s │             │
│  └──────────────────┘      └──────────────────┘             │
│                                                               │
│  ┌──────────────────┐      ┌──────────────────┐             │
│  │ [Orange Accent]  │      │ [Pink Accent]    │             │
│  │      🌍          │      │      📜          │             │
│  │ General Knowledge│      │    History       │             │
│  │ 📝 10 Q | ⏱️ 25s │      │ 📝 10 Q | ⏱️ 35s │             │
│  └──────────────────┘      └──────────────────┘             │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

## 📝 QUIZ SCREEN LAYOUT

```
┌─────────────────────────────────────────────────────────────┐
│  🎯 QuizMaster                                    🌙        │
└─────────────────────────────────────────────────────────────┘
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  🔬 Science                        ⏱️ 00:28           │  │
│  │                                                        │  │
│  │  Question 3 of 10                            30%      │  │
│  │  [████████░░░░░░░░░░░░░░░░░░░░░]  ← Progress Bar     │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  QUESTION 3                                           │  │
│  │                                                        │  │
│  │  What is the powerhouse of the cell?                 │  │
│  │                                                        │  │
│  │  ○  Nucleus                                           │  │
│  │  ○  Ribosome                                          │  │
│  │  ●  Mitochondria     ← Selected (highlighted)        │  │
│  │  ○  Chloroplast                                       │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
│  [← Previous]    [Quit Quiz]               [Next →]         │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

## 🏆 RESULTS SCREEN LAYOUT

```
┌─────────────────────────────────────────────────────────────┐
│  🎯 QuizMaster                                    🌙        │
└─────────────────────────────────────────────────────────────┘
│                                                               │
│                       🎉                                      │
│                                                               │
│                  Congratulations!                             │
│            You've completed the quiz!                         │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                                                        │  │
│  │                      80%                               │  │
│  │                   Your Score                           │  │
│  │                                                        │  │
│  │       [Gradient purple to green background]           │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌─────────┐     ┌─────────┐     ┌─────────┐               │
│  │    8    │     │    2    │     │   10    │               │
│  │ Correct │     │Incorrect│     │  Total  │               │
│  └─────────┘     └─────────┘     └─────────┘               │
│                                                               │
│        [← Back to Home]    [🔄 Retry Quiz]                  │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

## 🎨 DESIGN SYSTEM

### Color Palette

**Light Mode:**

- Background: #f8fafc (Light gray)
- Cards: #ffffff (White)
- Text Primary: #0f172a (Dark blue-gray)
- Text Secondary: #475569 (Medium gray)
- Primary: #6366f1 (Indigo)
- Success: #22c55e (Green)
- Danger: #ef4444 (Red)

**Dark Mode:**

- Background: #0f172a (Dark blue-gray)
- Cards: #1e293b (Darker blue-gray)
- Text Primary: #f8fafc (Light gray)
- Text Secondary: #cbd5e1 (Medium light gray)
- Other colors remain the same

### Category Colors

- Mathematics: #6366f1 (Indigo)
- Science: #10b981 (Emerald)
- General Knowledge: #f59e0b (Amber)
- History: #ec4899 (Pink)

### Typography

- Font: Inter (Google Fonts)
- Heading: 800 weight, large sizes
- Body: 400-600 weight, readable sizes
- All text is responsive with clamp()

### Spacing

- XS: 0.5rem (8px)
- SM: 0.75rem (12px)
- MD: 1rem (16px)
- LG: 1.5rem (24px)
- XL: 2rem (32px)
- 2XL: 3rem (48px)
- 3XL: 4rem (64px)

### Border Radius

- Small: 0.5rem (8px)
- Medium: 0.75rem (12px)
- Large: 1rem (16px)
- XL: 1.5rem (24px)
- Full: 9999px (Circle)

### Shadows

- SM: Subtle shadow for elevated elements
- MD: Standard shadow for cards
- LG: Prominent shadow for important elements
- XL: Maximum shadow for key components

## ✨ INTERACTION EFFECTS

### Hover States

- Category Cards: Lift up 8px, show colored top border
- Answer Options: Shift right 8px, show left accent bar
- Buttons: Lift up 2px, increase shadow
- Theme Toggle: Rotate 15° and scale 1.1x

### Selected States

- Answer Options: Light purple background, purple border
- Progress Fill: Gradient with shimmer animation

### Animations

- Fade In Up: Elements fade in from bottom (0.6s)
- Slide In: Question cards slide from right (0.4s)
- Scale In: Results icon bounces in (0.6s)
- Float: Logo icon gentle up/down motion (3s loop)
- Pulse: Timer icon fades in/out (1s loop)
- Shimmer: Progress bar shine effect (2s loop)

## 📱 RESPONSIVE BEHAVIOR

### Desktop (>768px)

- 2x2 grid for categories
- Side-by-side layouts
- Full spacing and padding

### Tablet (≤768px)

- Single column categories
- Stacked navigation
- Reduced spacing

### Mobile (≤480px)

- Optimized touch targets
- Larger buttons
- Simplified layouts
- Full-width elements

## 🎯 KEY FEATURES

### Visual Feedback

- ✅ Selected answers highlighted
- ⏱️ Timer warning at 5 seconds (red color + shake)
- 📊 Real-time progress bar
- 🎨 Category-specific color coding
- ✨ Smooth transitions everywhere

### Accessibility

- High contrast ratios (WCAG AA compliant)
- Keyboard navigation support
- Readable font sizes
- Clear labels and semantics
- Reduced motion support

### Premium Details

- Gradient backgrounds
- Glassmorphism effects
- Micro-animations
- Professional color palette
- Modern typography
- Consistent spacing system
- Shadow depth hierarchy
