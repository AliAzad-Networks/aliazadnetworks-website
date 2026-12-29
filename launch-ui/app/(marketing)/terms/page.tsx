import Navbar from "@/components/sections/shared/navbar/default";
import Topbar from "@/components/sections/shared/topbar/default";
import Footer from "@/components/sections/shared/footer/default"; 
import Terms from "@/components/sections/terms/default";

export const metadata = {
  title: "Our Work | AliAzad Networks",
  description: "Explore our portfolio and see how AliAzad Networks has helped businesses achieve their goals through innovative solutions.",
};

export default function OurWorkPage() {
  return (
    <main className="bg-background text-foreground min-h-screen w-full">
      <Topbar />
      <Navbar />
      <Terms />
      <Footer />
    </main>
  );
}