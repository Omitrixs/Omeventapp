import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono, Geist } from "next/font/google";
import "./globals.css";
import LightRays from "@/components/LightRays";
import { cn } from "@/lib/utils";
import NavBar from "@/components/NavBar";
import { PostHogProvider } from "@/components/PostHogProvider";
import PostHogPageView from "@/components/PostHogPageView";
import Footer from "@/components/Footer";
import { ClerkProvider } from "@clerk/nextjs";


const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const SchibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const MartianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Omeventapp",
  description: "The Hub for Every Dev Event You Mustn't Miss",
};

const clerkPublishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = (
    <html
      lang="en"
      className={cn("min-h-screen", "h-full", "antialiased", SchibstedGrotesk.variable, MartianMono.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-full flex flex-col">
        <PostHogProvider>
        <PostHogPageView />
  <NavBar/>
  <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
    <LightRays
        raysOrigin="top-center-offset"
        raysColor="#5dfeca"
        raysSpeed={0.8}
        lightSpread={0.9}
        rayLength={2}
        followMouse={true}
        mouseInfluence={0.06}
        noiseAmount={0}
        distortion={0}
        className="custom-rays"
        pulsating={false}
        fadeDistance={1}
        saturation={1}
    />
  </div>
    <main>
        {children}
    </main>
    <Footer />
        </PostHogProvider>
        </body>
    </html>
  );

  return clerkPublishableKey ? (
    <ClerkProvider publishableKey={clerkPublishableKey}>{content}</ClerkProvider>
  ) : content;
}
