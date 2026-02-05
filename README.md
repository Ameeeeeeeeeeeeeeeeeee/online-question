# 🎯 QuizMaster - Online Quiz Platform

A modern, responsive, and interactive online quiz platform built with HTML, CSS, and JavaScript.

## 🌟 Features

### Core Functionality

- ✅ **Multiple Quiz Categories**: Math, Science, General Knowledge, and History
- ✅ **Interactive Quiz Interface**: One question at a time with smooth transitions
- ✅ **Multiple Choice Questions**: Easy-to-use radio button selection with hover effects
- ✅ **Navigation Controls**: Previous, Next, and Quit buttons for full control
- ✅ **Timer System**: Countdown timer for each question with visual warnings
- ✅ **Progress Tracking**: Visual progress bar and question counter
- ✅ **Score Calculation**: Accurate scoring with percentage calculation
- ✅ **Detailed Results**: Shows correct/incorrect answers and final percentage
- ✅ **Question Review**: Comprehensive review showing all questions with your answers vs correct answers
- ✅ **Quiz Retry**: Option to restart the same quiz or go back home

### UI/UX Design

- 🎨 **Modern & Clean Design**: Premium, professional aesthetic
- 🌙 **Dark Mode Toggle**: Seamless theme switching with persistence
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- 🎭 **Smooth Animations**: Professional transitions and hover effects
- ♿ **Accessible**: High contrast colors and readable fonts
- ⌨️ **Keyboard Shortcuts**: Arrow keys for navigation, number keys for answers

### Technical Highlights

- 🔧 **Reusable Components**: Modular, well-structured code
- 📊 **Organized Data**: Quiz data in separate JSON structure
- 🎯 **No Backend Required**: Pure frontend implementation
- 📝 **Well-Commented Code**: Clear documentation throughout
- 🚀 **Performance Optimized**: Smooth 60fps animations

## 📁 Project Structure

```
newtt/
├── index.html          # Main HTML structure
├── styles.css          # Complete design system and styles
├── script.js           # Application logic and interactivity
├── quiz-data.js        # Quiz questions and categories
└── README.md           # This file
```

## 🚀 How to Run

1. **Open the Quiz Platform**:
   - Simply double-click `index.html` to open in your default browser
   - OR right-click `index.html` → Open With → Choose your preferred browser
   - OR drag and drop `index.html` into a browser window

2. **No server required** - This is a pure frontend application!

## 🎮 How to Use

### Taking a Quiz

1. **Select a Category**: Click on any quiz category card on the home screen
2. **Answer Questions**: Click on your chosen answer for each question
3. **Navigate**: Use Previous/Next buttons or arrow keys
4. **Watch the Timer**: Each question has a countdown timer
5. **Complete Quiz**: Click "Submit Quiz" on the last question
6. **View Results**: See your score, correct/incorrect answers, and percentage
7. **Try Again**: Click "Retry Quiz" or "Back to Home"

### Keyboard Shortcuts

- **Arrow Left (←)**: Previous question
- **Arrow Right (→)**: Next question / Submit
- **1, 2, 3, 4**: Select answer option 1, 2, 3, or 4

### Dark Mode

- Click the moon/sun icon in the header to toggle dark mode
- Your preference is saved automatically

## 📊 Quiz Categories

### 📐 Mathematics

- 10 questions covering algebra, geometry, and basic math
- 30 seconds per question
- Topics: Pi, percentages, triangles, calculus, Fibonacci

### 🔬 Science

- 10 questions covering physics, chemistry, and biology
- 30 seconds per question
- Topics: Elements, planets, cells, photosynthesis, atoms

### 🌍 General Knowledge

- 10 questions covering geography, history, and culture
- 25 seconds per question
- Topics: Capitals, famous people, oceans, countries, art

### 📜 History

- 10 questions covering world history
- 35 seconds per question
- Topics: Presidents, ancient civilizations, important events, inventions

## 🎨 Design Features

### Color Palette

- Each category has its own brand color
- Smooth gradients and transitions
- High contrast for accessibility
- Beautiful dark mode with adjusted colors

### Typography

- Uses Inter font family for modern, clean look
- Responsive font sizes
- Proper hierarchy and spacing

### Animations

- Smooth fade-in animations on page load
- Hover effects on interactive elements
- Progress bar with shimmer effect
- Timer pulse animation
- Category card lift effect

## 🔧 Customization

### Adding New Categories

Edit `quiz-data.js` and add a new object:

```javascript
newCategory: {
  name: "Your Category",
  icon: "🎯",
  color: "#yourColor",
  timePerQuestion: 30,
  questions: [
    {
      id: 1,
      question: "Your question?",
      options: ["A", "B", "C", "D"],
      correctAnswer: 0  // Index of correct answer (0-3)
    }
    // Add more questions...
  ]
}
```

### Changing Timer Duration

In `quiz-data.js`, modify the `timePerQuestion` value for each category.

### Customizing Colors

In `styles.css`, modify the CSS variables in the `:root` section:

```css
:root {
  --primary: #6366f1; /* Main brand color */
  --secondary: #10b981; /* Secondary accent */
  --accent: #f59e0b; /* Highlight color */
  /* ... and more */
}
```

## 📱 Responsive Breakpoints

- **Desktop**: Full layout with side-by-side elements
- **Tablet** (≤768px): Adjusted spacing and stacked layouts
- **Mobile** (≤480px): Single column, optimized touch targets

## ⚡ Performance

- All animations run at 60fps
- Minimal DOM manipulation
- Efficient event handling
- Lightweight (no external dependencies)

## 🌐 Browser Compatibility

Works on all modern browsers:

- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## 📝 Code Quality

- Clean, semantic HTML5
- Modular CSS with design tokens
- Well-organized JavaScript
- Comprehensive comments
- Accessibility best practices

## 🎯 Future Enhancements (Optional)

Here are some ideas for extending the platform:

- Add more quiz categories
- Implement difficulty levels
- Add a global leaderboard (requires backend)
- Sound effects and background music
- Share results on social media
- User accounts and progress tracking
- Random question order
- Hint system
- Multiple quiz modes (timed, practice, challenge)

## 📄 License

This project is free to use for personal and educational purposes.

## 🙏 Credits

Created with ❤️ using modern web technologies.

---

**Enjoy your QuizMaster experience!** 🎉
