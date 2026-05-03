import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BurnoutTracker — Monitor Your Content Creation Workload',
  description: 'Track posting frequency, spot burnout indicators, and get automated break suggestions. Built for YouTubers, bloggers, and social media creators.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="91f676f5-bbd7-494a-a11a-7ff45cd0e84f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
