# Junior-Gym - Premium Fitness Club

A modern, responsive, single-page showcase website built with HTML, CSS, and vanilla JavaScript, featuring smooth animations and a professional dark theme with vibrant orange accents.

## 🏋️ Features

- **Fully Responsive** — Optimized for mobile (375px), tablet (768px), and desktop (1440px+)
- **Smooth Scrolling Navigation** — One-page scroll with anchor links
- **Scroll-Triggered Animations** — Fade-in effects on scroll using Intersection Observer API
- **Interactive Gallery** — Image cards with hover zoom effects
- **Mobile Hamburger Menu** — Animated slide-in navigation for small screens
- **Contact Form** — Frontend validation with user feedback (no backend)
- **Professional Design** — Dark premium theme with orange (#f97316) accents, custom typography, glassmorphism cards

## 🚀 Live Sections

| Section | Description |
|---------|-------------|
| **Hero** | Full-viewport background image with gym name, tagline, and CTA button |
| **About Us** | Gym mission, values, and key statistics |
| **Facilities** | Image grid showcasing cardio zone, weight area, fitness studio, locker rooms, and more |
| **Classes** | Program cards (Yoga, HIIT, Strength, Spinning, Personal Training) |
| **Contact** | Address, phone, email, operating hours, and contact form |

## 📦 Technologies Used

- **HTML5** — Semantic markup
- **Tailwind CSS v4** — Utility-first CSS framework (CDN)
- **Vanilla JavaScript (ES6+)** — No frameworks or libraries required
- **Font Awesome 6** — Icon library (CDN)
- **Google Fonts** — Inter + Oswald for premium typography

## 📁 Project Structure

```
Junior-Gym/
├── index.html      # Main HTML file (single-page structure)
├── styles.css      # Custom CSS with animations & responsive styles
├── script.js       # JavaScript for scroll effects, menu, form handling
└── README.md       # This file
```

## 📖 How to Use

1. **Clone or download** this repository
2. **Open `index.html`** directly in any modern browser
3. No build tools or server required — it's fully static

```bash
# If you have Python installed, you can also serve it:
cd Junior-Gym
python3 -m http.server 8000
# Then open http://localhost:8000
```

## 🎨 Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Dark Background | `#0a0f1a`, `#111827` | Primary backgrounds |
| Card Background | `#1a1f2e`, `#1f2937` | Section cards |
| Orange Accent | `#f97316` | Buttons, icons, highlights |
| Text Primary | `#ffffff` | Main headings and text |
| Text Secondary | `#9ca3af` | Body text, descriptions |

## ✨ Customization Tips

- **Change images:** Replace Unsplash URLs in the `src` attributes of `<img>` tags
- **Update colors:** Modify CSS custom properties in `:root` of `styles.css`
- **Edit content:** All text is in `index.html` — easily search and replace
- **Modify animation speed:** Change animation durations in JavaScript and CSS

## 🖼️ Image Credits

All images sourced from [Unsplash](https://unsplash.com/) free stock photography. 
- [Hero image](https://images.unsplash.com/photo-1534438327276-14e5300c3a48)
- [Gym Equipment](https://images.unsplash.com/photo-1571902943202-507ec2618e8f)
- [Yoga](https://images.unsplash.com/photo-1544367567-0f2fcb009e0b)
- [HIIT](https://images.unsplash.com/photo-1518611012118-696072aa579a)

## 📝 License

Free to use for educational and portfolio purposes.
