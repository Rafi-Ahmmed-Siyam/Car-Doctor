'use server';

import { dbCollection, dbConnect } from '@/lib/db_connect';
import bcrypt from 'bcryptjs';

export const loginUser = async (payload) => {
   const { email, password } = payload;
   const userCollection = await dbConnect(dbCollection.USER_COLLECTION);

   const user = await userCollection.findOne({ email: email });
   console.log('find user',user)
   if (!user) return null;
   const isPassOk = await bcrypt.compare(password, user.password);
   console.log('passResult',isPassOk)
   if (!isPassOk) return null;
   return user;
};
