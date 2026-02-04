# School Website - Frontend

A professional school website built with React, featuring a public website and admin panel.

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional, defaults to localhost:5000):
```
REACT_APP_API_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm start
```

The app will open at http://localhost:3000

## Features

### Public Website
- Home page with image slider, highlights, latest notices & news
- About School, Vision, Mission, Aim pages
- Principal's Message
- Notices listing page
- News listing page
- Image gallery with category filter
- Contact page with form and Google Maps integration
- Responsive design (mobile, tablet, desktop)

### Admin Panel
- Secure login system (Default: admin@school.com / admin123)
- Manage home page slider/banner
- Edit about pages
- Add/Edit/Delete notices
- Add/Edit/Delete news
- Manage gallery images
- View and manage contact form submissions
- Edit contact information

## Page Routes

### Public Routes
- `/` - Home
- `/about` - About pages (About, Vision, Mission, Aim, Principal's Desk)
- `/notices` - All notices
- `/news` - All news
- `/gallery` - Image gallery
- `/contact` - Contact page

### Admin Routes
- `/admin/login` - Admin login
- `/admin/dashboard` - Dashboard
- `/admin/sliders` - Manage home slider
- `/admin/about-pages` - Manage about pages
- `/admin/notices` - Manage notices
- `/admin/news` - Manage news
- `/admin/gallery` - Manage gallery
- `/admin/contact-settings` - Contact info
- `/admin/contact-submissions` - View form submissions
