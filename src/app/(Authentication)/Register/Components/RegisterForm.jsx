'use client';

import { userRegister } from '@/app/actions/auth/registerUser';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function RegisterForm() {
   const router = useRouter();
   const handleSubmit = async (e) => {
      e.preventDefault();
      const form = e.target;
      const name = form.name.value;
      const email = form.email.value;
      const password = form.password.value;

      const payload = { name, email, password };

      try {
         const result = await userRegister(payload);
         const response = await signIn('credentials', {
            email,
            password,
            callbackUrl: '/',
            redirect: false,
         });
         if (response.ok) {
            router.push('/');
            form.reset();
         } else {
            alert('Authentication failed');
         }
      } catch (error) {
         alert('Something wrong');
      }
   };
   return (
      <form onSubmit={handleSubmit} className="fieldset">
         <div>
            <label className="label mb-2 font-medium text-lg text-black">
               Name
            </label>
            <input
               type="text"
               id="name"
               className="bg-neutral-secondary-medium border border-slate-500 text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
               placeholder="Enter your name"
               required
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
               placeholder="Your email"
               required
            />
         </div>
         <div className="mt-6">
            <label className="label mb-2 font-medium text-lg text-black">
               Password
            </label>
            <input
               type="password"
               id="password"
               className="bg-neutral-secondary-medium border border-slate-500 text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
               placeholder="Create Password"
               required
            />
         </div>

         <button className="btn btn-neutral mt-8 bg-orange-500 border-none">
            Register
         </button>
      </form>
   );
}
