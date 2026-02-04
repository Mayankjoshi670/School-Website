# School Website - MERN Stack Project

A complete school website with public-facing pages and a comprehensive admin panel for content management.

## Project Structure

```
school/
├── client/                 # React Frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   │   └── admin/     # Admin dashboard pages
│   │   ├── context/       # React context
│   │   ├── styles/        # CSS files
│   │   ├── utils/         # Utility functions
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
│
└── server/                # Node.js + Express Backend
    ├── models/            # MongoDB schemas
    ├── controllers/       # Business logic
    ├── routes/            # API routes
    ├── middleware/        # Authentication, etc
    ├── server.js          # Main server file
    ├── package.json
    ├── .env.example
    └── README.md
```

## Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally or cloud instance)

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB connection string

5. Create default admin (run once):
Already done 
```bash
npm start
# Then make POST request to: http://localhost:5000/api/admin/create-admin
```

6. Start development server:
```bash
npm run dev
```

Server runs on http://localhost:5000

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional):
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start development server:
```bash
npm start
```

App opens at http://localhost:3000

## Default Credentials

**Email:** admin@school.com  
**Password:** admin123
 
 
## API Endpoints

### Public Routes
```
GET  /api/public/home                    - Home page data
GET  /api/public/about/:type            - About page
GET  /api/public/notices                - All notices
GET  /api/public/news                   - All news
GET  /api/public/gallery                - Gallery images
GET  /api/public/contact-info           - Contact information
POST /api/public/contact-form           - Submit contact form
```

### Admin Routes (Protected)
```
POST /api/admin/login                   - Admin login
POST /api/admin/create-admin            - Create default admin

GET  /api/admin/sliders                 - Get sliders
POST /api/admin/sliders                 - Add slider
PUT  /api/admin/sliders/:id             - Update slider
DELETE /api/admin/sliders/:id           - Delete slider

GET  /api/admin/about-pages             - Get about pages
POST /api/admin/about-pages             - Create/Update about page

GET  /api/admin/notices                 - Get notices
POST /api/admin/notices                 - Add notice
PUT  /api/admin/notices/:id             - Update notice
DELETE /api/admin/notices/:id           - Delete notice

GET  /api/admin/news                    - Get news
POST /api/admin/news                    - Add news
PUT  /api/admin/news/:id                - Update news
DELETE /api/admin/news/:id              - Delete news

GET  /api/admin/gallery                 - Get gallery
POST /api/admin/gallery                 - Add image
PUT  /api/admin/gallery/:id             - Update image
DELETE /api/admin/gallery/:id           - Delete image

GET  /api/admin/contact-settings        - Get contact info
PUT  /api/admin/contact-settings        - Update contact info

GET  /api/admin/contact-submissions     - Get submissions
DELETE /api/admin/contact-submissions/:id - Delete submission
```
 

## Development Notes

- All content is dynamically loaded from database
- No hardcoded content on frontend
- JWT tokens are stored in localStorage
- Authentication tokens expire after 7 days
- Images use external URLs (configure your CDN)

 

 