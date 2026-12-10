import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { compare } from "bcryptjs";
import { z } from "zod";
import { sendAccountNotice } from "@/lib/account-notifications";
export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    ...(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
      ? [Google]
      : []),
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        const parsed = z
          .object({ email: z.string().email(), password: z.string().min(1) })
          .safeParse(credentials);
        if (!parsed.success) return null;
        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email.toLowerCase() },
        });
        if (
          !user?.passwordHash ||
          !(await compare(parsed.data.password, user.passwordHash))
        )
          return null;
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.sub = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) session.user.id = token.sub;
      return session;
    },
  },
  events: {
    async createUser({ user }) {
      if (!user.id) return;
      try {
        const emailPrefix = (user.email?.split("@")[0] ?? "student")
          .toLowerCase()
          .replace(/[^a-z0-9_]/g, "")
          .slice(0, 24);
        const username = `${emailPrefix || "student"}_${user.id.replace(/-/g, "")}`;
        await prisma.user.update({
          where: { id: user.id },
          data: { username },
        });
        await prisma.profile.upsert({
          where: { userId: user.id },
          create: { userId: user.id, language: "ar", dailyStudyMinutes: 120 },
          update: {},
        });
      } catch (error) {
        console.warn("OAuth account setup failed", {
          reason: error instanceof Error ? error.name : "unknown",
        });
      }

      // Keep notification delivery independent from profile initialization.
      if (!user.email) return;
      try {
        await sendAccountNotice({
          event: "signup",
          name: user.name ?? null,
          email: user.email,
        });
      } catch (error) {
        console.warn("Account email notification failed", {
          reason: error instanceof Error ? error.name : "unknown",
        });
      }
    },
    async signIn({ user }) {
      if (user.id) {
        try {
          await prisma.auditLog.create({
            data: {
              userId: user.id,
              action: "auth.sign_in",
              entity: "User",
            },
          });
        } catch (error) {
          console.warn("Sign-in activity could not be recorded", {
            reason: error instanceof Error ? error.name : "unknown",
          });
        }
      }
      if (!user.email) return;
      try {
        await sendAccountNotice({
          event: "login",
          name: user.name ?? null,
          email: user.email,
        });
      } catch (error) {
        console.warn("Account email notification failed", {
          reason: error instanceof Error ? error.name : "unknown",
        });
      }
    },
  },
});
