import CheckoutForm from '@/Components/Froms/CheckoutForm';
import React from 'react';

export default async function Checkout({ params }) {
   const { id } = await params;
   const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/service/${id}`
   );
   const data = await res.json();

   // console.log('service data', data);

   return (
      <div className="py-32">
         <h2 className="mb-3 font-semibold text-3xl text-center">
            Book service : {data?.title}
         </h2>
         <CheckoutForm data={data} />
      </div>
   );
}
