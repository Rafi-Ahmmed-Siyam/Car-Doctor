import UpdateCheckoutForm from '@/Components/Froms/UpdateCheckoutForm';
import { headers } from 'next/headers';
import React from 'react';

export default async function UpdateBooking({ params }) {
   const { id } = await params;
   const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/MyBookings/${id}`,
      {
         headers: new Headers(await headers()),
      }
   );
   const data = await res.json();
   // console.log(data);
   return (
      <div>
         <h2 className="text-2xl font-semibold text-center mt-7">
            Update Booking{' '}
         </h2>
         <UpdateCheckoutForm data={data} />
      </div>
   );
}
