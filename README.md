# 🚀 InternConnect — Virtual Internship Platform

A modern, fully responsive virtual internship platform built with **HTML**, **CSS**, and **JavaScript**. Designed to connect aspiring professionals with top companies offering remote internship opportunities.

![Status](https://img.shields.io/badge/Status-Live-brightgreen)
![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JS](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Screenshots](#-screenshots)
- [Sections Overview](#-sections-overview)
- [Customization](#-customization)
- [Browser Support](#-browser-support)
- [License](#-license)

---

## ✨ Features

### 🎨 Design & UI
- Clean, minimal design with soft white, light grey, and dark blue color palette
- Professional typography using **Inter** (Google Fonts)
- Fully responsive layout using **CSS Grid** and **Flexbox**
- Smooth fade-in scroll animations via **Intersection Observer API**
- Glassmorphism accents and decorative blob animations
- Font Awesome 6.5 icons throughout (no emojis)

### 🎬 YouTube Video Player
- Embedded YouTube course videos in a sleek modal player
- **Responsive 16:9 iframe** that fits all screen sizes
- Loading spinner while video loads
- **Error fallback UI** — if a video can't be embedded, shows "Video Unavailable" with an "Open on YouTube" button
- **URL validation** — supports `watch?v=`, `youtu.be/`, and `/embed/` formats
- Close via **✕ button**, **backdrop click**, or **Escape key**
- Auto-stops video playback on modal close

### 📱 Responsive Design
- **Desktop** (1024px+) — 3-column internship grid
- **Tablet** (768px–1024px) — 2-column grid
- **Mobile** (< 768px) — Single column, hamburger menu

### 🧩 Interactive Elements
- Sticky navbar with scroll shadow and active link highlighting
- Animated mobile hamburger menu with smooth open/close
- FAQ accordion (only one open at a time)
- Contact form with real-time front-end validation
- Hover effects on cards, buttons, and navigation links

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure |
| **CSS3** | Styling, Grid, Flexbox, animations |
| **JavaScript (ES6+)** | Interactivity, DOM manipulation |
| **Font Awesome 6.5** | Icon library |
| **Google Fonts (Inter)** | Typography |

> ⚡ **No frameworks, no APIs, no build tools** — pure vanilla web technologies.

---

## 📁 Project Structure

```
Virtual Internship Platform/
├── index.html          # Main HTML file
├── style.css           # Complete stylesheet
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- (Optional) A local server for development

### Option 1: Open Directly
Simply double-click `index.html` to open it in your browser.

### Option 2: Local Development Server
```bash
# Using npx (no install needed)
npx http-server . -p 8080

# Or using Python
python -m http.server 8080

# Or using VS Code
# Install "Live Server" extension → Right-click index.html → "Open with Live Server"
```

Then visit **http://localhost:8080** in your browser.

---

## 📸 Screenshots

### Hero Section
- Full-viewport gradient background
- Headline, description, and dual CTA buttons
- Decorative radial gradient blobs

### Internship Cards
- 6 featured internship cards in a responsive grid
- Each card has a **Watch Course** (video) and **Apply Now** button
- Hover lift effect with shadow

### Video Modal
- YouTube embed with loading spinner
- Error fallback with "Open on YouTube" button
- Backdrop blur and slide-up animation

---

## 📄 Sections Overview

| Section | Description |
|---|---|
| **Navbar** | Sticky, glassmorphism blur, hamburger menu on mobile |
| **Hero** | Full-screen intro with gradient, heading, CTAs |
| **Internships** | 6 cards — Software Engineering, UI/UX, Marketing, Data Analytics, Cybersecurity, Mobile Dev |
| **About** | Platform info with animated blob visuals and feature checklist |
| **FAQ** | 4-item accordion with smooth expand/collapse |
| **Contact** | Contact info + validated form (name, email, subject, message) |
| **Footer** | Brand info, quick links, social icons |

---

## ⚙️ Customization

### Change Colors
Edit the CSS variables in `style.css`:
```css
:root {
    --primary: #1a2b5e;       /* Dark blue */
    --accent: #3b5bdb;        /* Accent blue */
    --bg-light: #f4f6fb;      /* Light grey background */
    --text-dark: #1c1f2e;     /* Dark text */
    --text-muted: #5a607a;    /* Muted text */
}
```

### Change YouTube Videos
Update the `data-video` attribute on each card button in `index.html`:
```html
<button class="btn btn-watch" data-video="YOUR_VIDEO_ID" data-title="Your Title">
```
Supports video IDs, full YouTube URLs, and short URLs.

### Add More Internship Cards
Duplicate a card block inside `.grid-container` in `index.html`:
```html
<div class="card fade-in">
    <div class="card-icon"><i class="fa-solid fa-your-icon"></i></div>
    <h3>Your Internship Title</h3>
    <p>Your description here.</p>
    <div class="card-actions">
        <button class="btn btn-watch" data-video="VIDEO_ID" data-title="Title">
            <i class="fa-solid fa-play"></i> Watch Course
        </button>
        <a href="#contact" class="btn btn-outline">Apply Now</a>
    </div>
</div>
```

---

## 🌐 Browser Support

| Browser | Supported |
|---|---|
| Chrome 80+ | ✅ |
| Firefox 75+ | ✅ |
| Edge 80+ | ✅ |
| Safari 13+ | ✅ |
| Opera 67+ | ✅ |
| Mobile browsers | ✅ |

---

## 📝 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

---

## 👤 Author

**Harsh**

---

> Built with ❤️ using pure HTML, CSS, and JavaScript.
