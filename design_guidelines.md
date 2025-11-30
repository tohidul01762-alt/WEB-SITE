# Design Guidelines: TOHIDUL WEB HOUSE
## Science Fiction Space-Themed Portfolio Website

## Design Approach
**Reference-Based Approach**: Drawing inspiration from sci-fi interfaces (Interstellar UI, Mass Effect interfaces, Cyberpunk 2077 HUD) combined with modern web portfolio aesthetics (Awwwards-winning space-themed sites). The design will create an immersive cosmic experience with futuristic elements and dramatic visual impact.

## Typography System
- **Display Font**: "Orbitron" (Google Fonts) - Bold (700) for main headings, creating futuristic sci-fi impact
- **Body Font**: "Rajdhani" (Google Fonts) - Light (300) for body text, Medium (500) for subheadings
- **Accent Font**: "Share Tech Mono" (Google Fonts) - Regular (400) for technical details, timestamps, data displays

**Type Scale**:
- Hero Heading: text-6xl md:text-7xl lg:text-8xl
- Section Headings: text-4xl md:text-5xl
- Card Titles: text-2xl md:text-3xl
- Body Text: text-base md:text-lg
- Captions/Meta: text-sm

## Layout & Spacing System
**Tailwind Units**: Standardize on units of 4, 8, 16, and 24 (p-4, p-8, p-16, p-24, etc.)
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: gap-8 md:gap-12
- Card padding: p-6 md:p-8
- Container: max-w-7xl mx-auto px-4 md:px-8

## Core Components

### Navigation
Futuristic top navigation with glass-morphism effect:
- Fixed position with backdrop blur
- Logo (TOHIDUL WEB HOUSE) on left with animated glow effect
- Nav links on right with holographic underline on hover
- Hamburger menu for mobile with slide-in panel
- Include: Home, About, Projects, Contact

### Hero Section (Homepage)
Full viewport immersive experience (min-h-screen):
- Large hero heading "TOHIDUL WEB HOUSE" with animated text reveal
- Subtitle with typing animation effect
- Prominent CTA button "Explore the Universe" with glow effect
- Floating geometric shapes as decorative elements
- Particle animation overlay (subtle, not distracting)

### Black Hole Page Transitions
Custom transition component between all page navigations:
- Circular expanding animation from click point
- Spiral distortion effect mimicking gravitational lensing
- 800-1000ms duration for dramatic impact
- Fade out current page while transition plays
- Fade in new page after transition completes

### About Section/Page
Two-column layout on desktop, stacked on mobile:
- Left column: Animated profile card with border glow effect, creator name "MD TOHIDUL ISLAM", role/title, brief bio
- Right column: Skills grid (3 columns on desktop) with tech icons and holographic card effects
- Timeline component showing journey/experience with connecting lines

### Projects/Portfolio Section
Masonry/grid layout showcasing work:
- 3 columns on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Project cards with: thumbnail image, project title, tech stack tags, brief description, "View Project" link
- Hover effect: card lifts with enhanced glow, slight scale transform
- Each card has corner accent borders (sci-fi frame aesthetic)

### Contact Section/Page
Centered contact form with futuristic styling:
- Form fields: Name, Email, Message (textarea)
- Input fields with underline glow animation on focus
- Large "Send Transmission" submit button
- Social media links as glowing icon buttons below form
- Alternative: Email link with copy-to-clipboard function

### Footer
Full-width footer with segmented layout:
- Top section: Quick links grid (2-3 columns)
- Middle: Creator credit "Created by MD TOHIDUL ISLAM" with animated underline
- Bottom: Copyright, social links, back-to-top button
- Decorative star field pattern background

## Component Library

**Cards**:
- Base card: backdrop blur effect, border glow, rounded-xl corners
- Padding: p-6 md:p-8
- Hover state: transform scale-105, enhanced border glow

**Buttons**:
- Primary: Large text, px-8 py-4, rounded-full
- Secondary: Outlined version, px-6 py-3
- Icon buttons: Circular, p-3, for social links
- All buttons include subtle pulse animation on idle state

**Form Inputs**:
- Minimal design with bottom border only
- Focus state: border expands with glow effect
- Labels float above on focus/fill
- Error states with red accent glow

**Icons**: 
Use Font Awesome via CDN for:
- Social media icons (Github, LinkedIn, Twitter, etc.)
- Navigation icons (menu, close, arrow, external link)
- Skill/tech icons where applicable

## Images

**Hero Background**:
Large, high-quality space background image featuring deep space nebula with stars. Should be dark with pockets of vibrant cosmic clouds. Position: background-cover, background-center, with overlay gradient for text readability.

**Project Thumbnails**:
Each project card needs a representative image (1200x800px recommended). Use placeholder cosmic-themed abstract images during development. Images should have slight blur overlay with text/details overlaid.

**About Section**:
Optional: Profile photo or abstract geometric representation in animated card frame. If no photo, use geometric avatar placeholder.

**Decorative Elements**:
Scattered throughout: small planet/moon illustrations, constellation line patterns, floating geometric shapes (triangles, hexagons). These are SVG/CSS based, not images.

## Animations

**Page Load**:
- Stagger fade-in for elements (0.1s delay between each)
- Hero text slides up with fade
- Cards fade in on scroll into view

**Micro-interactions**:
- Button hover: subtle scale and glow intensification
- Card hover: lift effect (translateY(-8px))
- Link hover: underline draw animation
- Form input focus: border glow expansion

**Background**:
- Slow-moving particle field (stars drifting)
- Subtle parallax on scroll for layered elements
- Pulsing glow on accent elements (every 3-4 seconds)

**Critical**: Black hole transition is the signature animation - make it prominent and impressive but not nauseating. All other animations should be subtle and smooth.

## Responsive Breakpoints
- Mobile: < 768px (single column layouts)
- Tablet: 768px - 1024px (2 column layouts)
- Desktop: > 1024px (full layouts, 3 columns where applicable)

## Accessibility
- ARIA labels on all interactive elements
- Keyboard navigation support for all interactions
- Focus states clearly visible with glow outlines
- Reduced motion media query support (disable animations for users who prefer it)
- Semantic HTML structure throughout

This design creates an immersive, futuristic experience that will genuinely impress visitors while maintaining usability and professional polish.