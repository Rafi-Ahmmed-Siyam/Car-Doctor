'use server';

import { dbCollection, dbConnect } from '@/lib/db_connect';
import bcrypt from 'bcryptjs';

export const userRegister = async (payload) => {
   const { name, email, password } = payload;
   const userCollection = await dbConnect(dbCollection.USER_COLLECTION);

   if ( !email || !password) return { success: false };
   const isExist = await userCollection.findOne({ email: email });
   if (!isExist) {
      const securePass = await bcrypt.hash(password, 10);
      payload.password = securePass;
      const result = await userCollection.insertOne(payload);
      return { success: true };
   }

   return { success: false };
};
