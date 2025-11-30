'use client';
import { Chromium, Github } from 'lucide-react';
import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

export default function SocialLoginButtons() {
   const router = useRouter();
   const { data: session, status } = useSession();
   const handleSocialLogin = async (providerName) => {
      console.log(providerName);
      const result = await signIn(providerName, { redirect: false });
   };
   useEffect(() => {
      if (status === 'authenticated') {
         router.push('/');
         alert('Login successful');
      }
   }, [router, status]);
   // console.log(session, status);
   return (
      <div className="flex justify-center items-center gap-5">
         <button
            onClick={() => handleSocialLogin('google')}
            className="btn btn-circle "
         >
            <Chromium />
         </button>
         <button
            onClick={() => handleSocialLogin('github')}
            className="btn btn-circle "
         >
            <Github />
         </button>
      </div>
   );
}
