export const runtime = 'nodejs';
import { authOptions } from '@/lib/authOptions';
import { dbCollection, dbConnect } from '@/lib/db_connect';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

// get single booking data
export const GET = async (req, { params }) => {
   const { id } = await params;
   const session = await getServerSession({ req, ...authOptions });
   const { email } = session.user;
   const collection = await dbConnect(dbCollection.BOOKING_COLLECTION);
   const data = await collection.findOne({ _id: new ObjectId(id) });
   const isOwnerOk = email == data.customerEmail;
   if (isOwnerOk) {
      return NextResponse.json(data);
   } else {
      return NextResponse.json({ message: 'Forbidden' }, { status: 401 });
   }
};

// Patch single booking data
export const PATCH = async (req, { params }) => {
   const { id } = await params;
   const body = await req.json();
   const collection = await dbConnect(dbCollection.BOOKING_COLLECTION);
   // validation
   const session = await getServerSession(authOptions);
   const { email } = session.user;
   const bookingData = await collection.findOne({ _id: new ObjectId(id) });
   const isOwnerOk = email == bookingData.customerEmail;

   if (isOwnerOk) {
      const query = { _id: new ObjectId(id) };
      const updateDoc = {
         $set: { ...body },
      };

      const result = await collection.updateOne(query, updateDoc);
      revalidatePath('/MyBookings');
      return NextResponse.json(result);
   } else {
      return NextResponse.json({ message: 'Forbidden' }, { status: 401 });
   }
};
