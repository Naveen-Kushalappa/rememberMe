import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "rememberMe",
  description: "App to remember things you wanted to do",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
