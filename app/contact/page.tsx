import type { Metadata } from "next";
import { HubSpotForm } from "@/components/HubSpotForm";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Kyle Extrem in Newcastle, NSW about Newcastle Digest, Testimo, Digest Studio or writing.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-content px-6 pb-16 pt-12 md:px-0 md:pt-12">
      <h1 className="mb-8 font-heading text-[32px] font-bold">Contact</h1>

      <div className="space-y-8">
        <p className="text-[18px] leading-[1.8]">
          Send me a message using the form below.
        </p>

        <HubSpotForm />

        <p className="text-sm text-muted">
          Prefer email?{" "}
          <a
            href={`mailto:${siteConfig.author.email}`}
            className="underline hover:no-underline"
          >
            {siteConfig.author.email}
          </a>{" "}
          [KYLE TO CONFIRM: is this still the address you want public?]
        </p>
      </div>
    </main>
  );
}
