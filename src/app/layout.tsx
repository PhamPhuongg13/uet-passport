import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'UET Passport | UET Play',
  description: 'Khám phá 20 ngành học UET qua một hành trình sở thích công nghệ. Sản phẩm demo Teamwork SGUET S15.',
  openGraph: { title: 'UET Passport — Bạn sẽ mở khóa ngành học nào?', description: 'Một trạm khám phá sở thích công nghệ và 20 ngành UET.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
