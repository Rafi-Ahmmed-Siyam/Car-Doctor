import { MongoClient, ServerApiVersion } from 'mongodb';

export const dbCollection = {
   SERVICES_COLLECTION: 'services',
   USER_COLLECTION: 'users',
   BOOKING_COLLECTION: 'bookings',
};

export const dbConnect = async (collectionName) => {
   const client = new MongoClient(process.env.MONGO_URI, {
      serverApi: {
         version: ServerApiVersion.v1,
         strict: true,
         deprecationErrors: true,
      },
   });

   return client.db(process.env.DB_NAME).collection(collectionName);
};
