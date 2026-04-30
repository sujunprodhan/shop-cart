import { dbConnect } from '@/lib/dbconnect';
import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';


export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',

      credentials: {
        email: { label: 'email', type: 'email' },
        password: { label: 'Password', type: 'password'},
      },

      async authorize(credentials, req) {
        const { email, password } = credentials;

        // database
        const user = await dbConnect('users').findOne({ email });
        if (!user) {
          return null;
        }
        const isPassword = await bcrypt.compare(password, user?.password);
        if (!isPassword) {
          return null;
        }
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
        };
      },
    }),
  ],
  pages: {
    signIn: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }) {
      return token;
    },
    async session({ session, token }) {
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
