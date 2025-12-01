import Image from 'next/image';
import Link from 'next/link';

export default async function ServiceDetailsPage({ params }) {
   const p = await params;
   const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/service/${p.id}`
   );
   const data = await res.json();

   // console.log('service data', data);

   return (
      <div className="">
         {/* Details banner */}
         <section>
            <div
               className="hero min-h-80"
               style={{
                  backgroundImage: `url(${data.img})`,
               }}
            >
               <div className="hero-overlay"></div>
               <div className="hero-content text-neutral-content ">
                  <div className="max-w-md">
                     <h1 className="text-5xl font-bold ">Service Details</h1>
                  </div>
               </div>
            </div>

            <div className="mt-2.5 grid grid-cols-12 gap-2.5">
               <div className="col-span-9 ">
                  <Image
                     className="w-full min-h-72"
                     src={data.img}
                     alt="name"
                     width={1000}
                     height={300}
                  />
               </div>
               <div className="col-span-3">
                  <Link
                     href={`/Checkout/${p.id}`}
                     className="btn btn-block bg-orange-500"
                  >
                     Checkout
                  </Link>
                  <h2 className="text-2xl text-black font-bold text-center mt-3.5">
                     Price: ${data.price}
                  </h2>
               </div>
            </div>
         </section>
         Service Page
         {/* {JSON.stringify(data)} */}
      </div>
   );
}
