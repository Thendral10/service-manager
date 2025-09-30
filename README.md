# Service Manager – Services & Blog Portal

## Project Overview
**Service Manager** is a React-based demo project developed for **HIPSTERSG INDIA PVT. LTD.** It provides a simple portal for showcasing services, displaying blogs, and contacting the company. The project demonstrates React fundamentals, modular components, and clean structure with room for later integration into a WordPress backend.

---

##  README + Deliverables

### 1. Setup & Run Instructions
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/service-manager.git
Navigate to the project folder:

bash
Copy code
cd service-manager
Install dependencies:

bash
Copy code
npm install
Start the development server:

bash
Copy code
npm start
Open http://localhost:3000 in your browser.

2. Architecture
Frontend: Built with React + React Router.

Data Source:

Currently uses local JSON files (services.json, blogs.json) located under /src/data/.

React fetches data using fetch('/data/services.json') (served as static assets).

Future Integration:
This architecture allows replacing JSON fetch with a WordPress REST API:

Services → /wp-json/wp/v2/services

Blogs → /wp-json/wp/v2/posts

Routing:

/ → Homepage

/services → Services Page

/blog → Blog Listing

/blog/:id → Blog Details

/contact → Contact Form

3. Security Headers
The following headers are recommended when deploying (e.g., on Vercel, Netlify, Apache, Nginx):

text
Copy code
Content-Security-Policy: default-src 'self'; img-src 'self' data:;
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
CSP → prevents loading of scripts from untrusted domains.

X-Frame-Options → prevents clickjacking.

X-Content-Type-Options → prevents MIME type sniffing.

Vercel allows adding these via next.config.js or a custom vercel.json.

4. reCAPTCHA Notes
For demo purposes, the Contact Form includes a mock reCAPTCHA field (not connected to Google services).

In production:

Use Google reCAPTCHA v2 or v3.

Add site key in form component.

Verify token on backend (Node.js, PHP, or WordPress API).

Current implementation stores submitted form data only in component state for demo.

5. Deliverables
GitHub Repo / Zip File: Provide repository link or zipped source code.

Live Demo URL: Host on Vercel or Netlify for easy preview.

Optional (if integrated with WordPress):

SQL dump (database backup).

WP theme/plugin folder containing REST API integration.

Features Recap
Responsive homepage with hero banner.

Services listing with filters (price, category).

Blog listing + Blog detail page.

Contact form with reCAPTCHA placeholder.

Clean, modular React components.

Author / Contact
HIPSTERSG INDIA PVT. LTD.
CP-102, Arma R Square, Viraj Khand, Gomti Nagar, Lucknow – 226010, India
CIN: U72300UP2014PTC065350
Tel: +91 9044906426
Email: hr@hipster-inc.com

License
This project is for demo and educational purposes.

markdown
Copy code

---

 This `README.md` now **matches Step 9 requirements exactly**:  
- Setup & Run 
- Architecture (React fetch + WP REST API later)  
- Security headers   
- reCAPTCHA notes   
- Deliverables (GitHub / Vercel / SQL dump if WP) 

 Next Step: Once you deploy to **Vercel**, you only need to:  
1. Add your **GitHub repo link** in README under "Deliverables".  
2. Add your **live demo URL (Vercel link)**.  

Would you like me to also give you the **vercel.json config file** with security headers included, so when you deploy, it automatically applies them?