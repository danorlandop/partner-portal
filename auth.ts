import NextAuth from "next-auth";
import Resend from "next-auth/providers/resend";
import { isPartnerEmail } from "@/lib/hubspot";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Resend({
      apiKey: process.env.RESEND_API_KEY,
      from: "Partner Portal <noreply@resend.dev>",
    }),
  ],
  pages: {
    signIn: "/",
    error: "/",
    verifyRequest: "/verify",
  },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;
      try {
        return await isPartnerEmail(user.email);
      } catch (err) {
        console.error("Partner check failed:", err);
        return false;
      }
    },
    async session({ session, token }) {
      // Dummy mode: assign a static company ID for all partners
      session.user.hubspotCompanyId = (token.hubspotCompanyId as string) ?? "dummy-company-001";
      session.user.hubspotContactId = (token.hubspotContactId as string) ?? "dummy-contact-001";
      return session;
    },
    async jwt({ token }) {
      // Dummy mode: no real HubSpot lookup needed
      if (!token.hubspotCompanyId) {
        token.hubspotCompanyId = "dummy-company-001";
        token.hubspotContactId = "dummy-contact-001";
      }
      return token;
    },
  },
  session: { strategy: "jwt" },
});
