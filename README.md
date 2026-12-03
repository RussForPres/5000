# 5000

5000 is a soccer training planner and progress tracker designed to help players work toward 5,000 hours of deliberate soccer training.

## Features

- Soccer drill library
- Custom workout builder
- Estimated workout duration
- Before and after training pictures
- Training timer
- Training history and progress calendar
- Streaks and achievements
- Rest days and soccer study tracking
- Injury recovery mode and daily check-ins
- Recovery guides
- Meal search and recipes
- Responsive desktop and mobile layouts

## Technologies

- React
- Vite
- React Router
- React Context
- JavaScript
- CSS
- Lucide React
- LocalStorage
- Vitest
- React Testing Library

## Installation

Clone the repository and run:

```bash
npm install
npm run dev
```

## Application Routes

| Route | Description |
| --- | --- |
| / | Home and daily training check-in |
| /training | Drill library and workout builder |
| /progress | Training history and achievements |
| /recovery | Recovery guides and meal discovery |
| /account | Membership and upcoming features |
| * | 404 page |

## External API

The application uses TheMealDB API to retrieve recipes,
meal pictures, ingredients and cooking instructions.

The application includes loading states, error handling
and meal search functionality.

API: https://www.themealdb.com/api.php

## State Management

React useState manages individual component state.

React Context manages shared training data, workout
sessions, streaks, achievements and injury recovery.

LocalStorage saves progress between browser visits.

## Testing

Run automated tests using:

```bash
npx vitest run
```

Ten automated tests have passed, covering page rendering,
button interactions, training state and injury restrictions.

The application has also been visually tested in desktop
and mobile browser layouts.

## Production Build

```bash
npm run build
```

The production build completed successfully.

## Deployment

Deployment platform: Vercel

Live website: Pending deployment

## Screenshots

Screenshots will be added before final submission.

## Known Limitations

- Training data is stored locally in the browser.
- Browser storage has limited capacity for pictures.
- Online accounts and cloud synchronization are not implemented.
- Injury restrictions are enforced locally.
- Long-term streak edge cases require additional testing.
- Meal recommendations are not personalized.
- Interactive drill demonstrations are not yet available.

## Future Features

- AI-generated training plans
- Hands-free AI voice coaching
- Adaptive weekly workouts
- Augmented reality drill setup
- Customizable 3D player avatars
- Interactive drill demonstrations
- Personalized nutrition
- Training community
- Training reminders
- Separate camera and file upload options
- Online accounts and cloud storage

## Developer

Russell Joseph

5000 - Every hour counts.