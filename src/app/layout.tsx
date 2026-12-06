
import Navbar from "@/components/navbar/Navbar";
import "./globals.css";
import type { ReactNode } from "react";

export default function RootLayout({
    children,
}: {
    children: ReactNode;
    
}) {
    return (
        <html lang="en">
            <body>
                
                <header>
                    <Navbar />
                </header>

                <main>
                    {children}
                </main>

                <footer>
                    <h2>Here is the footer</h2>
                </footer>
            </body>
        </html>
    );
}
