import type { Metadata } from 'next';
import { StudioProvider } from '@/domain/demo-store';
import '@/styles/globals.scss';
export const metadata: Metadata = {
  title: { default:'StudioFlow — Creative Studio Operations',template:'%s | StudioFlow' },
  description:'Interactive, synthetic StudioFlow product-design case study based on StudioFlow Figma v2 desktop/mobile and RTL screens.',
  robots:{index:false,follow:false}
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
 return <html lang="en" suppressHydrationWarning><body><StudioProvider>{children}</StudioProvider></body></html>;
}
