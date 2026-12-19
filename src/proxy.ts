import { NextResponse, type NextRequest } from 'next/server';
import { SIDE_COOKIE, SIDE_HOME, parseSide } from '@/lib/side';

/**
 * `/` is the dental-or-medical entry page. A returning visitor who already chose goes straight
 * to their side; `/?choose=1` always shows the chooser. Only `/` is matched — product pages,
 * cart, checkout, the payment return and every other deep link are never intercepted.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.searchParams.has('choose')) return NextResponse.next();
  const side = parseSide(request.cookies.get(SIDE_COOKIE)?.value);
  if (!side) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = SIDE_HOME[side];
  return NextResponse.redirect(url);
}

export const config = { matcher: '/' };
