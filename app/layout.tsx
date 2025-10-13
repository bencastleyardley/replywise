import "./globals.css";

export const metadata = {
  title: "Replywise — AI review replies for SMBs",
  description:
    "Save hours and win more customers. AI drafts on-brand replies to Google, Facebook, and Yelp reviews so you can approve and send in minutes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
