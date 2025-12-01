import { authOptions } from '@/lib/authOptions';
import { dbCollection, dbConnect } from '@/lib/db_connect';
import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';

export async function GET(req) {
   const session = await getServerSession(authOptions);
   if (session) {
      console.log(session.user);
      const { email, name, image } = session.user;
      const collection = dbConnect(dbCollection.BOOKING_COLLECTION);
      const data = await (await collection)
         .find({ customerEmail: email })
         .toArray();

      return NextResponse.json(data);
   }
   return NextResponse.json({});
}

export async function POST(req) {
   const body = await req.json();
   try {
      const collection = await dbConnect(dbCollection.BOOKING_COLLECTION);
      const result = await collection.insertOne({ ...body });
      console.log(result);
      return NextResponse.json({ result });
   } catch (error) {
      console.log(error);
      return NextResponse.json({ message: error?.message });
   }
}
