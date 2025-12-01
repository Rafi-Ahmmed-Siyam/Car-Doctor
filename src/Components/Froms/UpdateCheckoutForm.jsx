'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React from 'react';

export default function UpdateCheckoutForm({ data }) {
   const { data: session, status } = useSession();
   const router = useRouter();
   const handleUpdate = async (e) => {
      e.preventDefault();
      const form = e.target;
      const date = form.date.value;
      const phone = form.number.value;
      const address = form.address.value;

      const payload = {
         // customerName: session?.user.name,
         // customerEmail: session?.user.email,
         date,
         phone,
         address,
         // service_ID: data.service_ID,
         // service_name: data.service_name,
         // service_img: data.service_img,
         // service_price: data.service_price,
      };
      // console.log(payload);

      try {
         const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/MyBookings/${data._id}`,
            {
               method: 'PATCH',
               body: JSON.stringify(payload),
            }
         );
         const result = await res.json();
         console.log(result);
         router.push('/MyBookings');
      } catch (error) {
         console.log(error);
      }
   };
   return (
      <form onSubmit={handleUpdate} className="fieldset">
         <div className="grid grid-cols-2 items-center justify-center gap-5">
            <div className="mt-6">
               <label className="label mb-2 font-medium text-lg text-black">
                  Name
               </label>
               <input
                  type="text"
                  id="name"
                  className="bg-neutral-secondary-medium border border-slate-500 text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                  placeholder="Enter your name"
                  defaultValue={session?.user.name}
                  readOnly
               />
            </div>
            <div className="mt-6">
               <label className="label mb-2 font-medium text-lg text-black">
                  Email
               </label>
               <input
                  type="email"
                  id="email"
                  className="bg-neutral-secondary-medium border border-slate-500 text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                  placeholder="Email"
                  defaultValue={session?.user.email}
                  readOnly
               />
            </div>
            <div className="mt-6">
               <label className="label mb-2 font-medium text-lg text-black">
                  Date
               </label>
               <input
                  type="date"
                  id="date"
                  className="bg-neutral-secondary-medium border border-slate-500 text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                  placeholder="Date"
                  defaultValue={data.date}
               />
            </div>

            <div className="mt-6">
               <label className="label mb-2 font-medium text-lg text-black">
                  Due Amount
               </label>
               <input
                  type="number"
                  id="amount"
                  defaultValue={data.service_price}
                  className="bg-neutral-secondary-medium border border-slate-500 text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                  placeholder="Amount"
                  readOnly
               />
            </div>
            <div className="mt-6">
               <label className="label mb-2 font-medium text-lg text-black">
                  Phone
               </label>
               <input
                  type="tel"
                  id="number"
                  className="bg-neutral-secondary-medium border border-slate-500 text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                  placeholder="Phone Number"
                  defaultValue={data.phone}
               />
            </div>
            <div className="mt-6">
               <label className="label mb-2 font-medium text-lg text-black">
                  Present Address
               </label>
               <input
                  type="text"
                  id="address"
                  className="bg-neutral-secondary-medium border border-slate-500 text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                  placeholder="Your Address"
                  defaultValue={data.address}
               />
            </div>
         </div>

         <button
            type="submit"
            className="btn btn-neutral mt-8 bg-orange-500 border-none"
         >
            Update
         </button>
      </form>
   );
}
