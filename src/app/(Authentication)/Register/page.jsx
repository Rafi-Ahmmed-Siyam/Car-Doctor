import Image from 'next/image';
import React from 'react';
import RegisterForm from './Components/RegisterForm';
import { Facebook, Github, Linkedin } from 'lucide-react';
import SocialLoginButtons from '../Components/SocialLoginButtons';

export default function Register() {
   return (
      <div className="py-24">
         <h2 className="text-center font-bold text-black text-3xl mb-8">
            Register{' '}
         </h2>
         <div className="flex justify-center items-start gap-10 ">
            <div className="">
               <Image
                  src={'/images/login/login.svg'}
                  alt="login"
                  height={500}
                  width={500}
                  className="w-[500px] h-[500px] "
               />
            </div>
            <div className="card  w-full max-w-xl shrink-0 ">
               <div className="card-body ">
                  <RegisterForm />
               </div>
               <SocialLoginButtons/>
            </div>
         </div>
      </div>
   );
}
