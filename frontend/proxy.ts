import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// UBAH NAMA FUNGSI: dari 'middleware' menjadi 'proxy'
export function proxy(request: NextRequest) {
  // 1. Cek apakah di file .env ada variabel MAINTENANCE_MODE=true
  const isMaintenanceMode = process.env.MAINTENANCE_MODE === 'true';

  // 2. Jika mode maintenance NYALA
  if (isMaintenanceMode) {
    if (request.nextUrl.pathname === '/maintenance') {
      return NextResponse.next();
    }
    return NextResponse.rewrite(new URL('/maintenance', request.url));
  }

  // 3. Jika mode maintenance MATI
  if (!isMaintenanceMode && request.nextUrl.pathname === '/maintenance') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Lanjutkan perjalanan user dengan normal
  return NextResponse.next();
}

// Config: Tentukan halaman apa saja yang dicegat proxy (abaikan file statis & gambar)
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};