import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// const geistSans = Geist({
// 	variable: "--font-geist-sans",
// 	subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
// 	variable: "--font-geist-mono",
// 	subsets: ["latin"],
// });

export const metadata: Metadata = {
	title: "On board",
	description: "Help on board engineers faster",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			// className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
		>
			<body className="h-screen flex flex-col">
				<main className="flex justify-center h-screen items-center">
					{children}
				</main>
			</body>
		</html>
	);
}
