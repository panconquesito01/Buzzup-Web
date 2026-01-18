import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Buzzup",
    description: "Connect with friends on Buzzup",
};

import { ThemeProvider } from "@/components/providers/ThemeProvider";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
