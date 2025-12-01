'use client';
import { Trash } from 'lucide-react';
import { useRouter } from 'next/navigation';

import React from 'react';

export default function DeleteBooking({ id }) {
   const router = useRouter();
   const handleDeleteBooking = async () => {
      const res = await fetch(
         `${process.env.NEXT_PUBLIC_API_URL}/api/service/${id}`,
         {
            method: 'DELETE',
         }
      );
      const data = await res.json();
      console.log(data);
      router.refresh();
   };
   return (
      <button onClick={handleDeleteBooking} className="btn btn-circle">
         <Trash />
      </button>
   );
}
