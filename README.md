# Babymoon Records - Music Studio Portfolio

A stunning, music-oriented portfolio website for Babymoon Records built with React, JavaScript, and Tailwind CSS.

## Features

- 🎵 **Stunning Music-Oriented UI** - Beautiful, modern design with music-themed animations
- 🎨 **Hero/Cover Section** - Eye-catching landing section with animated background
- 🎼 **Work Showcase** - Display your music projects and albums
- 🎧 **Spotify Integration** - Showcase your Spotify profile and play tracks directly on the website
- 📸 **Image Gallery** - Upload and showcase your stylish studio images with lightbox
- 🤝 **Collaboration Section** - Contact form for collaboration requests
- 🎯 **Services Section** - Showcase your music production services
- 📱 **Fully Responsive** - Works beautifully on all devices

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Customization

### Spotify Integration

To integrate your Spotify profile:

1. Get your Spotify Artist ID from your Spotify for Artists dashboard
2. Update the Spotify section in `src/components/SpotifySection.jsx`:
   - Replace `your-artist-id` with your actual Spotify Artist ID
   - Update the `spotifyProfile` object with your actual profile data
   - Update the `tracks` array with your actual tracks

### Images

Replace the placeholder images in:
- `src/components/WorkShowcase.jsx` - Project/album covers
- `src/components/ImageGallery.jsx` - Studio photos
- `src/components/SpotifySection.jsx` - Profile image

### Contact Information

Update contact details in `src/components/Collaboration.jsx`:
- Email address
- Phone number
- Location/address

### Colors

Customize colors in `tailwind.config.js` under the `babymoon` color palette.

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
  ├── components/
  │   ├── Navbar.jsx
  │   ├── Hero.jsx
  │   ├── About.jsx
  │   ├── WorkShowcase.jsx
  │   ├── Services.jsx
  │   ├── SpotifySection.jsx
  │   ├── ImageGallery.jsx
  │   ├── Collaboration.jsx
  │   └── Footer.jsx
  ├── App.jsx
  ├── main.jsx
  └── index.css
```

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- React Icons

## License

MIT

## Support

For support, email info@babymoonrecords.com or create an issue in the repository.

