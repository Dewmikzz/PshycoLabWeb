import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { TechStack } from "@/components/sections/TechStack"
import { Services } from "@/components/sections/Services"
import { Contact } from "@/components/sections/Contact"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <TechStack />
      <About />
      <Services />
      <Contact />
    </main>
  );
}
