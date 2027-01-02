import Navbar from "@/components/sections/shared/navbar/default";
import Topbar from "@/components/sections/shared/topbar/default";
import Footer from "@/components/sections/shared/footer/default"; 
import ContactHero from "@/components/sections/contact/contact-form/default";
import FAQ from "@/components/sections/shared/faq/default";
import Cta from "@/components/sections/shared/cta/default";

export const metadata = {
  title: "Contact Us | AliAzad Networks",
  description: "Get in touch with AliAzad Networks. Tell us what you want to automate or build. A solution engineer will reply within one buisness day with next steps",
};

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground min-h-screen w-full">
      <Topbar />
      <Navbar />
      <ContactHero />
      <FAQ />
      <Cta />
      <Footer />
    </main>
  );
}