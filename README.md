# Service Manager – Services & Blog Portal

## Project Overview

Service Manager is a demo project developed for **HIPSTERSG INDIA PVT. LTD.** It showcases:

- Services (via WordPress Custom Post Type)
- Blog Posts (via WordPress Posts API)
- Contact Page (with mock form + reCAPTCHA placeholder)

The project demonstrates:

- React fundamentals & modular components
- WordPress as a Headless CMS
- REST API integration
- Clean, extensible structure for future production deployment

---

## Deliverables

### Frontend (React + Vite)

- Built with React + React Router.
- Uses REST API fetch from WordPress backend.
- Responsive layout (Services, Blogs, Contact pages).
- Hosted on **Vercel**.

**Folder:** `/react-frontend`  
**Live Demo:** [https://service-manager-nine.vercel.app](https://service-manager-nine.vercel.app)  
**GitHub Repo:** [https://github.com/Thendral10/service-manager.git](https://github.com/Thendral10/service-manager.git)  

---

## Backend (WordPress – Headless CMS)

WordPress installed locally at: `http://localhost/service-manager`  

### Setup Instructions

1. **Install XAMPP**  
   - Make sure **Apache** and **MySQL** are running.

2. **Prepare WordPress folder**  
   - Place the WordPress files in your local server directory (`htdocs` for XAMPP  sites folder).  
   - **Rename the folder to `service-manager`** (this matches the React project configuration).

3. **Create Database**  
   - Open phpMyAdmin (`http://localhost/phpmyadmin`) or LocalWP database manager.  
   - Create a database named: `services`.

4. **Import SQL Dump**  
   - Import the provided `services.sql` file into the `services` database.  
   - This will populate the **Custom Post Types (services)** and **blog posts**.

5. **Configure WordPress**  
   - Edit `wp-config.php` in the `service-manager` folder with these details:
     ```php
     define('DB_NAME', 'services');
     define('DB_USER', 'root');        // Your MySQL username
     define('DB_PASSWORD', '');        // Your MySQL password
     define('DB_HOST', 'localhost');
     define('WP_DEBUG', true);         // Optional: enable debugging
     ```
   - Save the file.

6. **Access WordPress Admin**  
   - URL: [http://localhost/service-manager/wp-admin](http://localhost/service-manager/wp-admin)  
   - Login credentials for testing:
     - **Username:** `servicemanager`
     - **Password:** `Admin@123`  
   > Note: You can change credentials if needed.

7. **Verify WordPress REST API**  
   - Services: `http://localhost/service-manager/wp-json/wp/v2/services?_embed`  
   - Blogs: `http://localhost/service-manager/wp-json/wp/v2/posts?_embed`  
   - Single Blog: `http://localhost/service-manager/wp-json/wp/v2/posts/{id}?_embed`  
   > Test in browser or Postman to ensure endpoints return data.

8. **Run React App**  
   - Ensure the API endpoints in your React project point to your local WordPress:
     ```javascript
     fetch('http://localhost/service-manager/wp-json/wp/v2/services?_embed');
     fetch('http://localhost/service-manager/wp-json/wp/v2/posts?_embed');
     fetch(`http://localhost/service-manager/wp-json/wp/v2/posts/${id}?_embed`);
     ```
   - Start the React app (`npm start` or `npm run dev`) and verify the services and blogs display correctly.  
   > **Important:** WordPress backend must be running for services/blogs to display in React.

## Install dependencies and start the React app:

  npm install
  npm run dev


  Open http://localhost:5173
   and verify Services and Blog pages display data correctly.

Important: WordPress backend must be running for services/blogs to appear in React.

### Custom Post Type (CPT)

- **Services** created via **CPT UI** plugin.  
- Extra fields (Price, Category) → managed with **ACF plugin**.  
- Blog posts → default WordPress Posts with featured images.

---

### SQL dump

- Included: `services.sql` (to replicate the DB).  

**SQL Export Steps (optional)**  

If you want to create the `services.sql` yourself instead of using the provided file:

1. Open phpMyAdmin or Adminer.  
2. Select the WordPress database (`services`).  
3. Click **Export** → Quick → SQL → Go.  
4. Save the `.sql` file.  
5. To import: create a new empty database → click **Import** → select `.sql` file → Go.  WordPress site restored locally.

---

## REST API Endpoints used

| Type        | Endpoint                                                          |
|------------|------------------------------------------------------------------|
| Services    | http://localhost/service-manager/wp-json/wp/v2/services?_embed    |
| Blogs       | http://localhost/service-manager/wp-json/wp/v2/posts?_embed      |
| Single Blog | http://localhost/service-manager/wp-json/wp/v2/posts/{id}?_embed |

---

## Architecture

- **Frontend (React):** Fetches data dynamically from WordPress REST API.  
- **Backend (WordPress):** Headless CMS exposing only REST API endpoints.  
- **Images:** All service/blog images are fetched via WordPress; no local static images are required.  
- **Routing:**
/ → Homepage
/services → Services Page
/blog → Blog Listing
/blog/:id → Blog Details
/contact → Contact Form

yaml
Copy code

---

## Features

### Homepage

- Hero banner with brand name and tagline.  
- Navigation: Home, Services, Blog, Contact.

### Services Page

- Displays services fetched from WordPress CPT services.  
- Each card shows: Image, Title, Description, Price.  
- Supports filtering/search (future enhancement: by category or price).

### Blog Page

- Displays blog posts from WordPress default posts.  
- Each post shows: Featured image, Title, Excerpt, "Read More" link.  
- Clicking "Read More" navigates to Blog Details page.  
- Blog Details shows full content and featured image.

### Contact Page

- Form fields: Name, Email, Message.  
- Mock reCAPTCHA (stored in component state; no backend verification).  
- Submitted data saved in local storage.  
- Form clears inputs and resets reCAPTCHA on successful submission.  
- Optionally displays saved submissions and allows clearing them.

---

## Security Headers (for deployment)

Content-Security-Policy: default-src 'self'; img-src 'self' data:;
X-Frame-Options: DENY
X-Content-Type-Options: nosniff

yaml
Copy code

- CSP → Prevents untrusted scripts.  
- X-Frame-Options → Prevents clickjacking.  
- X-Content-Type-Options → Prevents MIME sniffing.

---

## reCAPTCHA Notes

- Contact form uses **Google test key** for demo purposes.  
- No backend verification required.  
- Warning text ("This reCAPTCHA is for testing purposes only") is expected and does **not affect project requirement**.

---

## Features Recap

- Services listing with filters (price, category)  
- Blog listing + Read More → Blog Details page  
- Contact form with mock reCAPTCHA  
- Modular React components  

---

## Author / Contact

**A. Thendral B.E**  
Web Developer
contact number: 9597204778
mailid: thendralofficial10@gmail.com
---

## License

This project is for demo and educational purposes only.