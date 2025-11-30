'use client';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const Loginform = () => {
   const router = useRouter();
   const handleLogin = async (e) => {
      e.preventDefault();
      const form = e.target;
      const email = form.email.value;
      const password = form.password.value;

      try {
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
         console.log('error', error);
      }
   };
   return (
      <form onSubmit={handleLogin} className="fieldset">
         <div className="">
            <label className="label mb-2 font-medium text-lg text-black">
               Email
            </label>
            <input
               type="email"
               id="email"
               className="bg-neutral-secondary-medium border border-slate-500 text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
               placeholder="Enter Email"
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
               placeholder="Type your password"
               required
            />
         </div>

         <button
            type="submit"
            className="btn btn-neutral mt-8 bg-orange-500 border-none"
         >
            Register
         </button>
      </form>
   );
};

export default Loginform;
