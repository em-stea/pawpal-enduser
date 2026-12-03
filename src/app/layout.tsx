import type {Metadata} from "next";

import "@/shared/styles/globals.css";
import {DMSans, Manrope} from "@/shared/styles/foundations/fonts";
import {Toaster} from "@/shared/components/toast/toast";

export const metadata: Metadata = {
  title: "Pawpal",
  description: "Veterinaria y Mascotas",
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  const fonts = `${DMSans.variable} ${Manrope.variable}`;

  return (
    <html suppressHydrationWarning className={fonts} lang="en">
      <body>
        <Toaster>{children}</Toaster>
      </body>
    </html>
  );
}
