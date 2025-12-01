import { loginUser } from '@/app/actions/auth/loginUser';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import GitHubProvider from 'next-auth/providers/github';
import { dbCollection, dbConnect } from './db_connect';

export const authOptions = {
   // Configure one or more authentication providers
   providers: [
      CredentialsProvider({
         // The name to display on the sign in form (e.g. "Sign in with...")
         name: 'Credentials',
         // `credentials` is used to generate a form on the sign in page.
         // You can specify which fields should be submitted, by adding keys to the `credentials` object.
         // e.g. domain, username, password, 2FA token, etc.
         // You can pass any HTML attribute to the <input> tag through the object.
         credentials: {
            username: {
               label: 'Username',
               type: 'text',
               placeholder: 'Enter Name',
            },
            email: {
               label: 'Email',
               type: 'email',
               placeholder: 'Enter Your email',
            },
            password: {
               label: 'Password',
               type: 'password',
               placeholder: 'Create a password',
            },
         },
         async authorize(credentials, req) {
            // Add logic here to look up the user from the credentials supplied

            const user = await loginUser(credentials);
            console.log('login user', user);

            if (user) {
               // Any object returned will be saved in `user` property of the JWT
               return user;
            } else {
               // If you return null then an error will be displayed advising the user to check their details.
               return null;

               // You can also Reject this callback with an Error thus the user will be sent to the error page with the error message as a query parameter
            }
         },
      }),
      GoogleProvider({
         clientId: process.env.GOOGLE_CLIENT_ID,
         clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      }),
      GitHubProvider({
         clientId: process.env.GITHUB_ID,
         clientSecret: process.env.GITHUB_SECRET,
      }),
   ],
   pages: {
      signIn: '/Login',
   },
   callbacks: {
      async signIn({ user, account, profile, email, credentials }) {
         // console.log('user', user);
         // console.log('account', account);
         // console.log('profile', profile);
         // console.log('email', email);
         // console.log('credentials', credentials);
         if (account) {
            const { name, email, image } = user;
            const { provider, providerAccountId } = account;
            const userCollection = await dbConnect(
               dbCollection.USER_COLLECTION
            );
            const isExist = await userCollection.findOne({ providerAccountId });
            if (!isExist) {
               const result = await userCollection.insertOne({
                  name,
                  email,
                  image,
                  provider,
                  providerAccountId,
               });
            }
         }
         return true;
      },
   },
};
