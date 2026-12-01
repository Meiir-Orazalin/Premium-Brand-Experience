import type { ReactNode } from "react";
export const metadata = {
  title: "%M% · Editorial Studio",
  robots: { index: false, follow: false },
};
export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
