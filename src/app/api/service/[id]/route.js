import { dbCollection, dbConnect } from '@/lib/db_connect';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

// Get single service data by service id
export async function GET(request, { params }) {
   const { id } = await params;
   // console.log(id);
   const collection = await dbConnect(dbCollection.SERVICES_COLLECTION);
   const query = { _id: new ObjectId(id) };
   const data = await collection.findOne(query);
   // console.log('data from server======>', data);
   return NextResponse.json(data);
}

// Delete my booking by id
export const DELETE = async (req, { params }) => {
   const { id } = await params;
   const session = await getServerSession();
   const { email } = session.user;
   const collection = await dbConnect(dbCollection.BOOKING_COLLECTION);
   const bookingService = await collection.findOne({ _id: new ObjectId(id) });

   if (email === bookingService.customerEmail) {
      const result = await collection.deleteOne({ _id: new ObjectId(id) });
      revalidatePath('/MyBookings');
      return NextResponse.json(result);
   } else {
      return NextResponse.json({ message: 'Forbidden' }, { status: 401 });
   }
};


