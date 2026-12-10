import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Login & Register",
  description:
    "Sign in or create your SSPIRE player account to manage bookings and gaming sessions.",
};

export default function LoginPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="PLAYER PORTAL"
        titlePrefix="ENTER YOUR"
        titleAccent="ACCOUNT."
        description="Access your SSPIRE gamer profile, manage station reservations, and track your session history."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Login / Register" },
        ]}
      />

      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <AuthForm />
      </section>
    </PageShell>
  );
}
