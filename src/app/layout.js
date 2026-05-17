import "./globals.css";

export const metadata = {
  title: "Rishita Prajapati | AI Engineer & ML Developer",
  description:
    "Portfolio of Rishita Prajapati — AI Engineer, Machine Learning Developer, Generative AI Enthusiast, IEEE Vice Chairperson, and GDG On Campus Content Lead.",
  keywords: [
    "AI Engineer",
    "Machine Learning",
    "Generative AI",
    "Portfolio",
    "Rishita Prajapati",
  ],
  openGraph: {
    title: "Rishita Prajapati | AI Engineer Portfolio",
    description:
      "Futuristic AI portfolio — explore projects, experience, and innovations by Rishita Prajapati.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
