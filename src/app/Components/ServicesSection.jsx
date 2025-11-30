import { dbCollection, dbConnect } from '@/lib/db_connect';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default async function ServicesSection() {
   const data = await (await dbConnect(dbCollection.SERVICES_COLLECTION))
      .find()
      .toArray();
   // console.log(data);
   return (
      <div className="grid grid-cols-12 gap-2.5 p-4">
         {data.map((item) => (
            <div
               className="col-span-4 border border-slate-300 rounded-lg p-2"
               key={item._id}
            >
               <Image
                  src={item.img}
                  alt={item.title}
                  width={314}
                  height={208}
                  className="w-full h-[280px] rounded-lg"
               />
               <h3 className="text-2xl font-semibold text-black mt-2.5">
                  {item.title}
               </h3>
               <div className="mt-2 flex justify-between items-center">
                  <span className="text-xl font-bold text-orange-500">
                     Price: ${item.price}
                  </span>
                  <Link href={`/Services/${item._id}`}>
                     <ArrowRight className="text-orange-500 font-bold cursor-pointer" />
                  </Link>
               </div>
            </div>
         ))}
      </div>
   );
}
