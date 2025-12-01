import DeleteBooking from '@/app/MyBookings/components/DeleteBooking';
import { SquarePen, Trash } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function MyBookingsTable({ data }) {
   return (
      <div className="overflow-x-auto py-6">
         <table className="table border-2 border-gray-400">
            {/* head */}
            <thead className="text-black bg-gray-300">
               <tr>
                  <th>Service Image</th>
                  <th>Service Name</th>
                  <th>Service Date</th>
                  <th>Service Price</th>
                  <th>Phone Number</th>
                  <th>Address</th>
                  <th></th>
                  <th></th>
               </tr>
            </thead>
            <tbody>
               {data.map((service) => (
                  <tr className="" key={service._id}>
                     <td>
                        <div className="flex items-center gap-3">
                           <div className="avatar">
                              <div className="mask mask-squircle h-12 w-12">
                                 <Image
                                    src={service.service_img}
                                    width={50}
                                    height={50}
                                    alt="booking img"
                                 />
                                 {/* <img
                                    src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                    alt="Avatar Tailwind CSS Component"
                                 /> */}
                              </div>
                           </div>
                        </div>
                     </td>
                     <td>{service?.service_name}</td>
                     <td>{service?.date}</td>
                     <td>{service?.service_price} $</td>
                     <td>{service?.phone} </td>
                     <td>{service?.address}</td>
                     <th>
                        <Link
                           href={`/UpdateBooking/${service._id}`}
                           className="btn btn-circle"
                        >
                           <SquarePen />
                        </Link>
                     </th>
                     <th>
                        <DeleteBooking id={service._id} />
                     </th>
                  </tr>
               ))}
            </tbody>
            {/* foot */}
         </table>
      </div>
   );
}
