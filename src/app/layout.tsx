import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import type { ReactNode } from "react"; // Added for React 19 compatibility

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "JP Distribution | Admin Dashboard",
    description: "B2B Wholesale E-commerce Admin & Backend API",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: ReactNode; // Changed from React.ReactNode for React 19 compatibility
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
