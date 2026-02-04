# School Website Backend

Node.js + Express + MongoDB backend API for the school website.

## Setup Instructions

1. Create a `.env` file in the server directory:
```
MONGODB_URI=mongodb://localhost:27017/school_website
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=development
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The server will run on http://localhost:5000

## Create Default Admin

Make a POST request to `http://localhost:5000/api/admin/create-admin` to create the default admin account (email: admin@school.com, password: admin123).

## API Endpoints

### Admin Routes (Protected - Require JWT Token)

**Auth:**
- POST `/api/admin/login` - Admin login
- POST `/api/admin/create-admin` - Create default admin

**Sliders:**
- GET `/api/admin/sliders` - Get all sliders
- POST `/api/admin/sliders` - Add slider
- PUT `/api/admin/sliders/:id` - Update slider
- DELETE `/api/admin/sliders/:id` - Delete slider

**About Pages:**
- GET `/api/admin/about-pages` - Get all about pages
- GET `/api/admin/about-pages/:type` - Get specific about page
- POST `/api/admin/about-pages` - Create/Update about page

**Notices:**
- GET `/api/admin/notices` - Get all notices
- POST `/api/admin/notices` - Add notice
- PUT `/api/admin/notices/:id` - Update notice
- DELETE `/api/admin/notices/:id` - Delete notice

**News:**
- GET `/api/admin/news` - Get all news
- POST `/api/admin/news` - Add news
- PUT `/api/admin/news/:id` - Update news
- DELETE `/api/admin/news/:id` - Delete news

**Gallery:**
- GET `/api/admin/gallery` - Get gallery images
- POST `/api/admin/gallery` - Add gallery image
- PUT `/api/admin/gallery/:id` - Update gallery image
- DELETE `/api/admin/gallery/:id` - Delete gallery image

**Contact:**
- GET `/api/admin/contact-settings` - Get contact info
- PUT `/api/admin/contact-settings` - Update contact info
- GET `/api/admin/contact-submissions` - Get form submissions
- DELETE `/api/admin/contact-submissions/:id` - Delete submission

### Public Routes (No Authentication Required)

- GET `/api/public/home` - Get home page data
- GET `/api/public/about/:type` - Get about page
- GET `/api/public/principal` - Get principal's desk
- GET `/api/public/notices` - Get all notices
- GET `/api/public/news` - Get all news
- GET `/api/public/gallery` - Get gallery (supports ?category filter)
- GET `/api/public/contact-info` - Get contact information
- POST `/api/public/contact-form` - Submit contact form
