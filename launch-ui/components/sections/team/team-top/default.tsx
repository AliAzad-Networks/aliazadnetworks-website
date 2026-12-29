"use client";

import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { Linkedin, Twitter, Github } from "lucide-react";
import Link from "next/link";

export default function TeamCarousel({ className }: { className?: string }) {
  const members = [
    {
      name: "Tauqeer Ali",
      role: "Founder & CEO",
      image: "/assets/images/client/tauqeer-ali.jpeg",
      linkedin: "https://www.linkedin.com/in/tauqeerali/",
      twitter: "#",
      github: "#",
    },
    {
      name: "Armaan Mehdi",
      role: "Director of Operations",
      image: "/assets/images/client/armaan.jpeg",
      linkedin: "https://www.linkedin.com/in/armaan-mehdi-986141155/",
      twitter: "https://x.com/tauqeerali01",
      github: "https://github.com/tauqeerali1",
    },
  ];

  return (
    <Section className={cn("relative overflow-hidden py-16 md:py-24 bg-muted/30", className)}>
      <div className="max-w-container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-2xl md:text-3xl text-foreground">
            Meet Our Team
          </h1>
          <p className="text-base text-black max-w-md mx-auto mt-2">
            A group of engineers, designers, and researchers working together to build reliable digital experiences.
          </p>
        </div>

        {/* Members */}
        <div className="flex flex-wrap items-stretch justify-center gap-5 md:gap-6">
          {members.map((member, index) => (
            <div
              key={index}
              className="bg-card border border-border hover:border-primary/30 transition-all rounded-xl p-5 w-[280px] sm:w-[300px]"
            >
              <img
                src={member.image}
                alt={member.name}
                className="h-[245px] w-full object-cover object-top rounded-lg"
                loading="lazy"
              />
              <h3 className="text-base font-semibold text-foreground mt-4">
                {member.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-0.5">
                {member.role}
              </p>
              <div className="flex gap-3 mt-4">
                <Link href={member.linkedin} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-muted rounded-lg flex items-center justify-center hover:bg-muted/80">
                  <Linkedin className="w-4 h-4" />
                </Link>
                <Link href={member.twitter} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-muted rounded-lg flex items-center justify-center hover:bg-muted/80">
                  <Twitter className="w-4 h-4" />
                </Link>
                <Link href={member.github} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-muted rounded-lg flex items-center justify-center hover:bg-muted/80">
                  <Github className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}