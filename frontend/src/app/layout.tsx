import type { Metadata } from "next";
import type { ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import { ServiceWorkerRegister } from "@/components/service-worker-register";

export const metadata: Metadata = {
  title: "TCGen | AI Test Case Generator",
  description:
    "Generate and validate Selenium test cases from product requirement documents using AI agents.",
  applicationName: "TCGen",
  appleWebApp: {
    capable: true,
    title: "TCGen",
    statusBarStyle: "black-translucent",
  },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full">
        <ServiceWorkerRegister />
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
