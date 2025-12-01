// 'use client';
import MyBookingsTable from '@/Components/Tables/MyBookingsTable';
import { headers } from 'next/headers';
// import React, { useEffect, useState } from 'react';

const fetchMyBookings = async () => {
   const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/service`, {
      headers: new Headers(await headers()),
   });
   const myData = await res.json();
   return myData;
};

export default async function MyBookings() {
   // const [data, setData] = useState([]);
   // useEffect(() => {
   //    const fetchMyBookings = async () => {
   //       const res = await fetch(`http://localhost:3000/api/service`);
   //       const myData = await res.json();
   //       setData(myData);
   //    };
   //    fetchMyBookings()
   // }, []);

   const data = await fetchMyBookings();

   return (
      <div>
         <MyBookingsTable data={data} />
      </div>
   );
}
