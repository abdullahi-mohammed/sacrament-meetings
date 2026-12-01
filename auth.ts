import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { authConfig } from './auth.config';

const bishopricUser = {
  id: 'bishopric',
  name: 'Bishopric',
  email: process.env.AUTH_BISHOPRIC_EMAIL ?? 'bishopric@oakhills.ward',
};

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({
            email: z.email(),
            password: z.string().min(6),
          })
          .safeParse(credentials);

        if (!parsedCredentials.success) {
          return null;
        }

        const { email, password } = parsedCredentials.data;
        const expectedEmail = bishopricUser.email;
        const passwordHash = process.env.AUTH_BISHOPRIC_PASSWORD_HASH;

        if (!passwordHash || email.toLowerCase() !== expectedEmail.toLowerCase()) {
          console.log('Invalid credentials');
          return null;
        }

        const passwordsMatch = await bcrypt.compare(password, passwordHash);
        if (!passwordsMatch) {
          console.log('Invalid credentials');
          return null;
        }

        return {
          id: bishopricUser.id,
          name: bishopricUser.name,
          email: bishopricUser.email,
        };
      },
    }),
  ],
});
