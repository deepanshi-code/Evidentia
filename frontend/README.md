# Frontend

The Next.js (App Router) and Tailwind CSS app for Evidentia.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Structure

```
frontend/
├── app/
│   ├── layout.js          # Root layout: Navbar + page + Footer
│   ├── page.js            # Home (Hero + Card grid)
│   ├── dashboard/page.js  # Dashboard placeholder
│   ├── about/page.js      # About placeholder
│   └── login/page.js      # Login placeholder
├── components/
│   ├── Navbar.jsx         # App name, 4 links, profile icon, mobile menu
│   ├── Hero.jsx           # Headline, subheadline, CTA button, optional image
│   ├── Card.jsx           # Reusable card: title, description, image, optional action
│   └── Footer.jsx         # Links, copyright, social icons
└── public/images/         # Illustrations used by the Hero and Cards
```

## Scripts

- `npm run dev`: start the development server
- `npm run build`: create a production build
- `npm run lint`: run ESLint
