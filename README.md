# Solid Profile Viewer

A modern, beautiful, and user-friendly profile viewer for Solid WebIDs built with Next.js, TypeScript, and React.

## 🌟 Features

- **Beautiful Modern UI**: Clean, responsive design with excellent UX/UI principles
- **WebID Support**: View any Solid WebID profile with query parameter support
- **Content Type Parsing**: Handles `text/turtle` and `application/ld+json` content types
- **Profile Information**: Displays profile images, names, titles, organizations, and descriptions
- **Contact Management**: Shows contacts with their profile information
- **Storage Discovery**: Lists storage locations and types
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Default Profile**: Automatically redirects to Sir Tim Berners-Lee's profile if no WebID is provided

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd solid-profile-viewer
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## 🎯 Usage

### Basic Usage

1. **Default Profile**: Visit the app to see Sir Tim Berners-Lee's profile
2. **Custom WebID**: Add a `webid` query parameter to view any Solid profile:
   ```
   http://localhost:3000/?webid=https://example.solid.com/profile/card#me
   ```

### Supported WebID Formats

The app supports any valid HTTP/HTTPS URL that returns:
- `text/turtle` (RDF Turtle format)
- `application/ld+json` (JSON-LD format)
- `text/html` (with embedded RDFa or microdata)

### Example WebIDs

- **Sir Tim Berners-Lee**: `https://timbl.solidcommunity.net/profile/card#me`
- **Inrupt Profile**: `https://id.inrupt.com/timbl?lookup`

## 🏗️ Architecture

### Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **RDF Parsing**: N3.js for RDF processing
- **State Management**: React hooks
- **Build Tool**: Next.js built-in bundler

### Project Structure

```
solid-profile-viewer/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page component
├── components/             # React components
│   ├── Header.tsx         # Header with WebID input
│   ├── ProfileViewer.tsx  # Main profile display
│   ├── ContactCard.tsx    # Individual contact cards
│   ├── StorageCard.tsx    # Storage information cards
│   ├── LoadingSpinner.tsx # Loading animation
│   └── ErrorMessage.tsx   # Error display
├── types/                  # TypeScript type definitions
│   └── solid.ts           # Solid profile interfaces
├── utils/                  # Utility functions
│   ├── solid-parser.ts    # RDF parsing logic
│   ├── solid-service.ts   # WebID fetching service
│   └── cn.ts              # Class name utilities
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

### Key Components

1. **SolidService**: Handles WebID fetching and content negotiation
2. **SolidParser**: Parses RDF data (Turtle and JSON-LD)
3. **ProfileViewer**: Main component displaying profile information
4. **Header**: Navigation and WebID input interface

## 🔧 Configuration

### Environment Variables

No environment variables are required for basic functionality.

### Customization

- **Styling**: Modify `tailwind.config.js` for custom colors and design tokens
- **Default WebID**: Change the default WebID in `utils/solid-service.ts`
- **Content Types**: Adjust supported content types in the service layer

## 📱 Responsive Design

The app is fully responsive with:
- **Mobile-first approach**: Optimized for mobile devices
- **Flexible layouts**: Adapts to different screen sizes
- **Touch-friendly**: Large touch targets and intuitive gestures
- **Progressive enhancement**: Works on all modern browsers

## 🎨 Design System

### Color Palette

- **Primary**: Blue tones for interactive elements
- **Solid**: Neutral grays for content and backgrounds
- **Semantic**: Red for errors, green for success states

### Typography

- **Font**: Inter (Google Fonts)
- **Hierarchy**: Clear heading levels and readable body text
- **Accessibility**: High contrast ratios and readable font sizes

### Components

- **Cards**: Consistent card design with subtle shadows
- **Buttons**: Interactive buttons with hover states
- **Forms**: Clean form inputs with focus states
- **Navigation**: Intuitive tab-based navigation

## 🚀 Performance Features

- **Lazy Loading**: Components load as needed
- **Optimized Images**: Efficient image handling with fallbacks
- **Minimal Bundle**: Tree-shaking and code splitting
- **Fast Rendering**: Optimized React rendering

## 🔒 Security Considerations

- **CORS Handling**: Proper handling of cross-origin requests
- **Input Validation**: WebID URL validation
- **Error Boundaries**: Graceful error handling
- **No Authentication**: Public profile viewing only

## 🧪 Testing

### Manual Testing

1. Test with various WebID formats
2. Verify error handling with invalid URLs
3. Test responsive design on different devices
4. Check accessibility features

### Automated Testing

```bash
npm run type-check  # TypeScript type checking
npm run lint        # ESLint code quality check
```

## 🌐 Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile**: iOS Safari 14+, Chrome Mobile 90+
- **Features**: ES2020, CSS Grid, Flexbox, CSS Custom Properties

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **Solid Community**: For the Solid specification and ecosystem
- **Sir Tim Berners-Lee**: For his profile as the default example
- **Next.js Team**: For the excellent React framework
- **Tailwind CSS**: For the utility-first CSS framework

## 📞 Support

For issues and questions:
1. Check the error messages in the app
2. Review the browser console for technical details
3. Ensure the WebID is publicly accessible
4. Verify the content type is supported

## 🔮 Future Enhancements

- **Authentication Support**: Handle private Solid profiles
- **Profile Editing**: Allow users to edit their own profiles
- **Advanced RDF Features**: Support for more RDF formats
- **Social Features**: Share and discover profiles
- **Offline Support**: Progressive Web App capabilities
- **Internationalization**: Multi-language support

---

Built with ❤️ for the Solid community
