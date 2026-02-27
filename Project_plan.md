# Dog Potty & Food Tracker - Detailed Project Plan

## Project Overview
A mobile-focused React web application for tracking dog bathroom habits and feeding schedule. The app emphasizes quick, tap-based logging with minimal friction.

## Core Features (Must-Have)

### 1. Potty Tracking
- **Quick Log Interface**
  - Two primary buttons: "💩 Poop" and "💧 Pee"
  - Location toggle: "Outside" / "Inside" (default to Outside)
  - Auto-timestamp on submission
  - Single tap to log (type + location + time)

- **Outside Potty Streak**
  - Counter displays current streak
  - Increments with each outside potty event (poop OR pee)
  - Resets to 0 when dog goes inside
  - Prominent display on main screen
  - Visual celebration when streak milestones are hit (5, 10, 25, 50, 100)

### 2. Food Tracking
- **Quick Log Interface**
  - "🍖 Add Meal" button
  - Text input for food type (with common suggestions)
  - Auto-timestamp on submission
  - Optional amount field (cups, grams, etc.)

### 3. History View
- **Timeline Display**
  - Chronological list of all events (potty + food)
  - Visual icons to differentiate event types
  - Grouped by date
  - Show: type, location (for potty), time, food details (for meals)
  - Ability to delete entries (with confirmation)

### 4. Data Persistence
- Use browser localStorage to persist data across sessions
- JSON structure for events array
- Auto-save on every action

## Technical Architecture

### Technology Stack
- **Framework**: React 18+ with Hooks
- **Styling**: Tailwind CSS (mobile-first approach)
- **Icons**: Lucide React
- **State Management**: React useState/useContext
- **Storage**: localStorage API
- **Date Handling**: Native JavaScript Date objects

### Component Structure
```
src/
├── App.jsx (main container)
├── components/
│   ├── QuickLog.jsx (main logging interface)
│   ├── StreakDisplay.jsx (outside potty streak counter)
│   ├── PottyButtons.jsx (poop/pee buttons with location)
│   ├── FoodLog.jsx (meal logging interface)
│   ├── Timeline.jsx (history view)
│   ├── EventCard.jsx (individual event display)
│   ├── DeleteConfirmation.jsx (modal for delete action)
│   └── Navigation.jsx (bottom nav bar)
├── hooks/
│   ├── useLocalStorage.js (localStorage abstraction)
│   └── useStreak.js (streak calculation logic)
└── utils/
    ├── dateHelpers.js (formatting functions)
    └── streakCalculator.js (streak logic)
```

### Data Model
```javascript
// Event Object Structure
{
  id: "uuid-string",
  type: "poop" | "pee" | "food",
  timestamp: ISO 8601 string,
  location: "outside" | "inside" | null, // null for food events
  foodDetails: {
    name: string,
    amount: string (optional)
  } | null // null for potty events
}

// App State
{
  events: Event[],
  currentStreak: number,
  longestStreak: number
}
```

## Implementation Steps

### Phase 1: Setup & Foundation (Step 1-3)
1. **Initialize React App**
   - Create React app with Vite
   - Install dependencies: tailwindcss, lucide-react
   - Configure Tailwind for mobile-first design
   - Set up basic file structure

2. **Create Data Layer**
   - Implement useLocalStorage hook
   - Create event data model
   - Build helper functions for CRUD operations
   - Test localStorage persistence

3. **Build Main Layout**
   - Create App.jsx with basic structure
   - Implement responsive container (max-width for mobile)
   - Add bottom navigation component
   - Set up routing between Log and History views (use simple state toggle)

### Phase 2: Potty Tracking (Steps 4-7)
4. **Build Quick Log Interface**
   - Create QuickLog component
   - Add large, touch-friendly buttons for Poop and Pee
   - Implement location toggle (Outside/Inside)
   - Style with vibrant colors and clear icons

5. **Implement Potty Logging Logic**
   - Connect buttons to event creation
   - Generate unique IDs for events
   - Save to localStorage on submission
   - Add haptic feedback (if supported) or visual feedback

6. **Build Streak Display**
   - Create StreakDisplay component
   - Implement useStreak hook
   - Calculate current streak from events array
   - Add visual elements (fire emoji, progress ring, etc.)

7. **Add Streak Celebration**
   - Detect milestone achievements
   - Show celebratory animation/message
   - Track longest streak in localStorage

### Phase 3: Food Tracking (Steps 8-9)
8. **Build Food Log Interface**
   - Create FoodLog component
   - Add "Add Meal" button
   - Create input form with food name and optional amount
   - Implement common food suggestions (dropdown or quick buttons)

9. **Implement Food Logging Logic**
   - Connect form to event creation
   - Save food events to localStorage
   - Add to unified events array

### Phase 4: History & Display (Steps 10-12)
10. **Build Timeline Component**
    - Create Timeline component
    - Fetch and sort events by date (newest first)
    - Group events by day
    - Display with date headers

11. **Create Event Cards**
    - Build EventCard component
    - Style different event types with unique colors/icons
    - Show all relevant details (time, location, food info)
    - Add delete button (trash icon)

12. **Implement Delete Functionality**
    - Create DeleteConfirmation modal
    - Wire up delete action
    - Update localStorage
    - Recalculate streak if potty event deleted

### Phase 5: Polish & Testing (Steps 13-15)
13. **Mobile Optimization**
    - Test on various screen sizes
    - Ensure touch targets are at least 44x44px
    - Add pull-to-refresh indicator on timeline
    - Optimize font sizes for readability

14. **Add Loading States & Error Handling**
    - Show loading indicators if needed
    - Handle localStorage quota exceeded
    - Add empty states for new users
    - Validate form inputs

15. **Final Testing & Deployment**
    - Test all user flows
    - Test localStorage edge cases
    - Verify streak calculation accuracy
    - Deploy to Netlify/Vercel

## Suggested Light Features

### Quick Wins (Minimal Effort, High Value)
1. **Export Data Button**
   - Download events as JSON file
   - Useful for backup or switching devices
   - Implementation: ~30 lines of code

2. **Today's Summary**
   - Small card showing: "Today: X poops, Y pees, Z meals"
   - Updates live as events are logged
   - Helps owners track daily patterns

3. **Last Event Indicator**
   - Show time since last potty/meal
   - Example: "Last pee: 2 hours ago"
   - Useful for potty training schedules

4. **Quick Undo**
   - Toast notification after logging with "Undo" button (5 second timeout)
   - Prevents accidental entries
   - Improves user experience

### Optional Enhancements (Consider for v2)
- **Multi-dog Support**: Add dog profiles (requires more complex data model)
- **Reminder Notifications**: Browser notifications for feeding times (requires permission handling)
- **Simple Charts**: Bar chart showing potty success rate by day (using recharts)
- **Notes Field**: Optional text note on any event

## UI/UX Guidelines

### Color Palette
- **Poop**: Brown/orange tones (#8B4513, #D2691E)
- **Pee**: Blue/teal tones (#4A90E2, #50C5E8)
- **Food**: Green/yellow tones (#4CAF50, #FFC107)
- **Outside**: Success green (#10B981)
- **Inside**: Warning red/orange (#EF4444)
- **Background**: Clean white or light gray
- **Streak**: Gold/fire colors (#F59E0B, #DC2626)

### Typography
- Primary font: System font stack (SF Pro, Roboto, Segoe UI)
- Large button text: 18-20px, bold
- Body text: 16px
- Timestamp text: 14px, gray

### Interaction Patterns
- **Button Press**: Scale down slightly + shadow lift
- **Location Toggle**: Sliding animation between states
- **Event Log**: Slide in from right when added
- **Delete**: Swipe left to reveal delete button (optional) or tap trash icon

## Success Metrics
- Time to log event: < 5 seconds
- Streak calculation accuracy: 100%
- App loads in < 2 seconds on 3G
- Zero data loss between sessions
- Works offline (after initial load)

## Development Timeline Estimate
- **Phase 1**: 2-3 hours
- **Phase 2**: 3-4 hours  
- **Phase 3**: 2-3 hours
- **Phase 4**: 3-4 hours
- **Phase 5**: 2-3 hours
- **Total**: ~12-17 hours for MVP

## Notes for AI Agent Implementation
- Start with the data model and localStorage hooks first
- Build UI components in isolation before connecting them
- Test streak logic thoroughly with various scenarios
- Use console.logs liberally during development
- Keep components small and focused (< 150 lines each)
- Write inline comments for complex logic (especially streak calculation)
- Use TypeScript prop validation or PropTypes for type safety
- Ensure all buttons have proper accessibility attributes
- Test with React DevTools to inspect state changes

---

**Ready to build?** Follow the phases sequentially. Each step should be completable independently and testable before moving to the next.