import { getToken } from 'next-auth/jwt';
import { NextResponse } from 'next/server';

// This function can be marked `async` if using `await` inside
export async function proxy(req) {
   // console.log('from middleware', request.nextUrl.pathname);
   const token = await getToken({
      req,
      secureCookie: process.env.NODE_ENV === 'production' ? true : false,
   });
   console.log('token', token);
   if (token) {
      return NextResponse.next();
   } else {
      return NextResponse.redirect(new URL('/Login', req.url));
   }
}

export const config = {
   matcher: [
      '/MyBookings',
      '/MyBookings/:path*',
      '/UpdateBooking',
      '/Checkout/:path*',
   ],
};
