WEB DEVELOPMENTWEDE5020 PoE — DIS Retail Store Website



This contains my Practical of Evidence (PoE) project for WEDE5020.  

The project is a responsive \*\*Retail Store Website\*\* in \*\*HTML, CSS, and later JavaScript\*\*.  





== Project Structure ==

DIS RetailStore/

│── CSS/style.css # External stylesheet

│── Document/POE PART 1/ # All HTML pages

│ ├── Index.html #Homepage

│ ├── about.html #About page

│ ├── contact.html #Contact page

│ ├── enquiry.html #Enquiry form

│ └── products.html #Products/services page

│── images/ #Site images (logo, products, etc.)

│── screenshots/ #Screenshots of responsive design

│── README.md #This file





== How to Run the Website ==

1\. Open the folder: `Document/POE PART 1/`

2\. Double-click \*\*Index.html\*\* → this will open the homepage in your browser.

3\. Use the navigation bar to move between \*\*About\*\*, \*\*Products\*\*, \*\*Enquiry\*\*, and \*\*Contact\*\* pages.

4\. Ensure `CSS/style.css` and the `images/` folder remain in their current locations, otherwise styling and images may crash



#Part 1 — HTML Structure

\- Created \*\*5 HTML pages\*\*: `Index.html`, `about.html`, `products.html`, `enquiry.html`, `contact.html`

\- Added \*\*navigation bar\*\* linking all pages

\- Used \*\*semantic HTML\*\*: headings, sections, paragraphs

\- Added \*\*forms\*\* on enquiry and contact pages with required fields

\- Checked basic accessibility (labels on inputs, alt text on images)



#Part 2 — CSS Styling & Responsive Design

\- Added external stylesheet: `CSS/style.css`

\- Implemented:

&nbsp; - Reset/normalisation for consistent styling across browsers

&nbsp; - CSS variables for colours, fonts, and spacing

&nbsp; - Header/navigation styled using \*\*Flexbox\*\*

&nbsp; - Hero and card layouts styled using \*\*CSS Grid\*\*

&nbsp; - Forms styled with labels, inputs, focus states, and buttons

&nbsp; - Responsive design breakpoints:

&nbsp;   - \*\*Desktop (≥1200px)\*\*

&nbsp;   - \*\*Tablet (≤900px)\*\*

&nbsp;   - \*\*Mobile (≤600px)\*\*

\- Added \*\*hover/active/focus states\*\* for interactivity and accessibility

\- Styled responsive images with `max-width: 100%`

\- Added basic print stylesheet for clean output



== Screenshots ==

Screenshots demonstrating the website responsiveness:



\- Desktop: !\[Desktop](screenshots/desktop.png)

\- Tablet: !\[Tablet](screenshots/tablet.png)

\- Mobile: !\[Mobile](screenshots/mobile.png)



\*(Screenshots must be saved in `/screenshots/` with the filenames above.)\*



== Changelog ==

#Part 1

\- Created HTML structure for 5 pages

\- Added navigation bar and forms



#Part 2

\- Created `CSS/style.css` with full responsive design

\- Linked stylesheet to all HTML pages

\- Fixed heading hierarchy based on feedback

\- Added focus outlines for accessibility

\- Created `/screenshots/` folder and added responsive screenshots



== Git Commit Notes ==

Commits were made frequently with descriptive messages, for example:

\- `Add base HTML pages for Part 1`

\- `Link stylesheet and add basic CSS variables`

\- `Implement responsive grid layout`

\- `Style enquiry and contact forms`

\- `Add screenshots for Part 2`



== Checklist Before Submission ==

\- \[x] All 5 HTML pages complete in `Document/POE PART 1/`

\- \[x] `CSS/style.css` linked correctly in every page

\- \[x] Images display correctly from `/images/`

\- \[x] Responsive design tested at desktop, tablet, mobile widths

\- \[x] Screenshots saved in `/screenshots/`

\- \[x] README updated with Part 1 + Part 2 information

\- \[x] Git commits pushed with descriptive messages


#Part 3

\- Added interactive lightbox gallery and product search filter.

\- Implemented form validation and confirmation messages.

\- Added meta title, description, keywords to all pages.

\- Created sitemap.xml and robots.txt.

\- Confirmed mobile responsiveness.

#Changelog
\- [13 November 2025] Added Part 3 JavaScript (script.js)

\- [13 November 2025] Added SEO files (sitemap.xml, robots.txt)

\- [13 November 2025] Inserted meta tags and updated README
