import NextAuth, { NextAuthOptions } from "next-auth";
// IMPORTANT : On utilise l'adaptateur compatible avec NextAuth v4
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  // Connecte NextAuth à ta DB Prisma
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // 1. Vérifier si les champs sont remplis
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email et mot de passe requis");
        }

        // 2. Chercher l'utilisateur dans la base de données
        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });

        // 3. Vérifier si l'utilisateur existe et a un mot de passe (ceux connectés via Google n'en ont pas)
        if (!user || !user.password) {
          throw new Error("Aucun utilisateur trouvé avec cet email");
        }

        // 4. Comparer le mot de passe saisi avec le hash dans la DB
        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error("Mot de passe incorrect");
        }

        // 5. Tout est bon, on retourne l'utilisateur
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
        };
      }
    })
  ],
  callbacks: {
    // Permet de garder l'ID et le Rôle dans la session
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        // session.user.role = token.role; // Si tu as géré les rôles
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    }
  },
  pages: {
    signIn: '/login',
    newUser: '/signup',
  },
  secret: process.env.NEXTAUTH_SECRET, // Assure-toi que cette variable est dans ton .env
};