# LGS Portfolio Site

A Next.js-based portfolio and product catalog site showcasing creative projects in narrative design and textile art.

## Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
.
├── app/
│   ├── layout.js           # Root layout with navbar & footer
│   ├── globals.css         # Global styles
│   ├── page.js             # Home page
│   ├── about/
│   │   └── page.js         # About page
│   └── projects/
│       └── [slug]/
│           └── page.js     # Dynamic project detail page
├── public/
│   ├── projects.json       # Project data
│   └── images/             # Project images (to be added)
├── package.json
├── next.config.js
└── README.md
```

## Features

- ✨ Home page with featured projects
- 🎨 Responsive project grid
- 📄 Dynamic project detail pages
- 📱 Mobile-friendly design
- 🚀 SEO-optimized with Next.js
- 💾 Easy data management via JSON

## Next Steps

1. **Add project images**: Place images in `/public/images/`
2. **Update project data**: Edit `/public/projects.json` with your projects
3. **Customize styling**: Modify `/app/globals.css`
4. **Add more content**: Create additional pages as needed
5. **Deploy**: Push to GitHub and deploy to Vercel, Netlify, or your hosting

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)

## License

MIT



git clone https://github.com/spacegru31/lgs.git
