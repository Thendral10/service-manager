 Service Manager – Services & Blog Portal
Project Overview

Service Manager is a demo project developed for HIPSTERSG INDIA PVT. LTD.
It showcases:

- Services (via WordPress Custom Post Type)

- Blog Posts (via WordPress Posts API)

- Contact Page (with mock form + reCAPTCHA placeholder)

The project demonstrates:

React fundamentals & modular components

WordPress as a Headless CMS

REST API integration

Clean, extensible structure for future production deployment

## Deliverables
## Frontend (React + Vite)

Built with React + React Router.

Uses REST API fetch from WordPress backend.

Responsive layout (Services, Blogs, Contact pages).

Hosted on Vercel .

## Folder: /react-frontend
 Live Demo: https://service-manager-nine.vercel.app/  

 GitHub Repo: https://github.com/Thendral10/service-manager.git  

## Backend (WordPress – Headless CMS)

WordPress installed locally at: http://localhost/service-manager

### Setup Instructions
1. Install WordPress locally ( / XAMPP /.).
2. Import the provided SQL dump file (`services.sql`) into your local WordPress database.
3. After import, create your own WordPress admin account during setup (default credentials are not included for security).

Custom Post Type (CPT): Services (via CPT UI plugin).

Extra fields (Price, Category) → managed with ACF plugin.

Blog posts → default WordPress Posts with featured images.

## SQL dump included: services.sql (to replicate the DB).

## REST API Endpoints used:

Services → http://localhost/service-manager/wp-json/wp/v2/services?_embed

Blogs → http://localhost/service-manager/wp-json/wp/v2/posts?_embed

Single Blog → http://localhost/service-manager/wp-json/wp/v2/posts/{id}?_embed

## Setup & Run Instructions
## Backend – WordPress Setup

Install WordPress (XAMPP / MAMP / LocalWP).

Create DB: service_manager.

Import wordpress_db.sql (see SQL export steps below).

Place WordPress in /htdocs/service-manager.

Configure wp-config.php with DB credentials.

Install required plugins:

CPT UI → for Services CPT.

ACF → for Price & Category fields.

Verify API endpoints in browser (see above).

## SQL Export Steps (to recreate DB)

If you want to create the wordpress_db.sql yourself instead of providing a file:

Open phpMyAdmin or your preferred DB management tool.

Select your WordPress database ( service).

Click Export tab.

Choose Export Method: Quick and Format: SQL.

Click Go → It will download a .sql file containing your entire DB.

This SQL file includes:

WordPress core tables

CPT services entries

ACF fields (Price, Category)

Blog posts

Media uploads (note: media files are stored in /wp-content/uploads)

To import:

Create a new empty DB.

Go to Import tab → select the .sql file → Click Go.

Your WordPress site is now fully restored locally.

 Frontend – React Setup

Clone repo:

git clone https://github.com/Thendral10/service-manager.git 
cd service-manager/


## Install dependencies:

npm install


Run dev server:

npm run dev


Open http://localhost:5173

 Ensure WordPress backend is running before testing React app.

## Architecture

Frontend (React) → Fetches data from WordPress API.

Backend (WordPress) → Headless CMS, only exposes REST API.

Note: All service and blog images are fetched dynamically from the WordPress backend via the REST API; no local static images are required.

## Data Fetching:

Services: /wp-json/wp/v2/services

Blogs: /wp-json/wp/v2/posts?_embed

## Routing:

/ → Homepage

/services → Services Page

/blog → Blog Listing

/blog/:id → Blog Detail

/contact → Contact Form

## Features
Homepage

Hero banner with brand name and tagline.

Navigation: Home, Services, Blog, Contact.

Services Page

Displays services fetched from WordPress CPT services.

Each card shows: Image, Title, Description, Price.

Supports filtering/search (by category or price if implemented in future).

Blog Page

Displays blog posts from WordPress default posts.

Each post shows: Featured image, Title, Excerpt, "Read More" link.

Clicking "Read More" navigates to Blog Details page.

Blog Details shows full content and featured image.

Contact Page

Form fields: Name, Email, Message.

Mock reCAPTCHA: Stored in component state; no backend verification.

Submitted data saved in local storage.

Form clears inputs and resets reCAPTCHA on successful submission.

Optionally displays saved submissions and allows clearing them.

## Security Headers (for deployment)
Content-Security-Policy: default-src 'self'; img-src 'self' data:;
X-Frame-Options: DENY
X-Content-Type-Options: nosniff

 CSP → Prevents untrusted scripts.

 X-Frame-Options → Prevents clickjacking.

 X-Content-Type-Options → Prevents MIME sniffing.

##  reCAPTCHA Notes
- Current contact form includes a mock reCAPTCHA field for demo purposes.
- Submitted form data is stored only in component state.
- No backend verification or Google reCAPTCHA integration is required.

Note: The contact form uses Google’s test reCAPTCHA key, which shows a demo warning. This is intentional for the demo. For production, replace with your own site/secret key from Google reCAPTCHA Admin.


## Features Recap

 Services listing with filters (price, category).

 Blog listing + Read More → Blog Details page.

 Contact form with reCAPTCHA placeholder.

 Modular React components.

## Author / Contact
A. Thendral B.E  
Web Developer
Tel: +91 9597204778  
Email: thendralofficial10@gmail.com


## License

This project is for demo and educational purposes only.