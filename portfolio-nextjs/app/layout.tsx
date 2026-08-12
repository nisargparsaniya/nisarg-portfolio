// Import the Script component from Next.js to handle external scripts (like Google Analytics) fast
import Script from 'next/script';
// Import your global CSS file so styles apply to the whole website
import "./globals.css";

// The 'metadata' object is Next.js's magic way of writing SEO <meta> tags. It puts these in the <head>.
export const metadata = {
  // Sets the <title> tag for the browser tab and Google searches
  title: "NisargParsaniya - CSE Student & Developer Portfolio",
  // Sets the <meta name="description"> tag for the summary under the title in Google
  description: "Welcome to the portfolio of Nisar Parsaniya, a Computer Science Engineering student from Junagadh specializing in Python, JavaScript, and full-stack web development.",
  // Sets the <meta name="keywords"> tag
  keywords: ["Nisarg Parsaniya", "CSE Student", "Developer", "Portfolio", "Junagadh"],
  // Sets the <meta name="author"> tag
  authors: [{ name: "NISARG PARSANIYA" }],
  // Open Graph tags (og:) make your links look like beautiful cards when shared on WhatsApp/LinkedIn
  openGraph: {
    title: "Nisarg Parsaniya - CSE Student & Full-Stack Developer Portfolio",
    description: "Explore the projects and skills of Nisarg Parsaniya, a CSE student from Junagadh...",
    url: "https://nisargparsaniya.onrender.com",
    siteName: "Nisarg Parsaniya Portfolio",
    images: [
      {
        url: "https://nisargparsaniya.onrender.com/portfolio-preview.jpg", // The image shown in the link preview
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  // Twitter card tags make your link look good when tweeted
  twitter: {
    card: "summary_large_image",
    title: "Nisarg Parsaniya - CSE Student & Full-Stack Developer Portfolio",
    description: "Explore the projects and skills of Nisarg Parsaniya...",
    images: ["https://res.cloudinary.com/dxtx1kkwy/image/upload/v1752916912/cropped_circle_image_svys8e.png"],
  },
  // Google Site Verification tag for Google Search Console
  verification: {
    google: "PPXm3AJCrEHUCMujTWFCrk3swM3XKv6wkzanTBEd0i8",
  }
};

// RootLayout is the main wrapper for your entire website. Every page goes inside this.
export default function RootLayout({ children }) {
  // Returns the actual HTML structure
  return (
    // The main <html> tag
    <html lang="en">
      {/* The <head> tag for things that don't fit in the metadata object above */}
      <head>
        {/* Loading FontAwesome for your icons (GitHub, LinkedIn, etc.) */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        
        {/* Injecting your JSON-LD Structured Data so Google knows exactly who you are */}
        {/* dangerouslySetInnerHTML is React's way of safely injecting raw HTML or scripts */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Nisarg Parsaniya",
              "url": "https://nisargparsaniya.onrender.com",
              "jobTitle": "Computer Science Student & Developer",
              "worksFor": {
                "@type": "Organization",
                "name": "Student at Noble University"
              },
              "address": {
                "@type": "362015",
                "addressLocality": "Junagadh",
                "addressRegion": "GJ",
                "addressCountry": "IN"
              },
              "sameAs": [
                "https://www.linkedin.com/in/nisarg-parsaniya-02a23a359",
                "https://github.com/nosargparsaniya",
                "https://twitter.com/nisarrparsaniya"
              ]
            })
          }}
        />
      </head>
      {/* The <body> tag where your visual content goes */}
      <body>
        {/* Next.js <Script> component for Google Analytics. 'strategy="afterInteractive"' ensures it doesn't slow down your page load */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-99YHC1D6ZB" strategy="afterInteractive" />
        {/* The configuration script for Google Analytics */}
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-99YHC1D6ZB');
          `}
        </Script>
        
        {/* 'children' is a placeholder. Next.js will automatically inject the content of page.js right here! */}
        {children}
      </body>
    </html>
  );
}