"use client";

import { useState, useEffect, type ReactNode } from "react";
import { type VariantProps } from "class-variance-authority";
import {
  Menu,
  ArrowRightIcon,
  ChevronDown,
  X,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import LaunchUI from "@/components/logos/launch-ui";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Navbar as NavbarComponent,
  NavbarLeft,
  NavbarRight,
} from "@/components/ui/navbar";
import Navigation from "@/components/ui/navigation";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

/* ------------------------------------------------------------------ */
/*  WhatsApp icon (same as CTA component)                             */
/* ------------------------------------------------------------------ */

const WhatsAppIcon = () => (
  <svg
    className="mr-2 h-4 w-4 text-[#25D366]"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.077 4.928C17.191 3.041 14.683 2 12.006 2 6.798 2 2.548 6.193 2.54 11.393c-.003 1.748.456 3.457 1.328 4.985L2.25 21.75l5.422-1.56c1.473.853 3.136 1.303 4.84 1.304h.004c5.198 0 9.456-4.195 9.464-9.396.004-2.51-.97-4.873-2.857-6.76zM12.034 19.79h-.003c-1.494 0-2.958-.403-4.228-1.16l-.303-.18-3.297.95 1.007-3.176-.177-.315c-.801-1.346-1.224-2.89-1.222-4.474.008-4.322 3.526-7.833 7.857-7.833 2.096 0 4.067.818 5.55 2.302 1.482 1.485 2.298 3.46 2.293 5.554-.008 4.322-3.526 7.832-7.85 7.832zm4.354-6.05c-.242-.12-1.43-.704-1.65-.784-.22-.08-.38-.12-.54.12-.16.24-.622.784-.763.945-.14.16-.28.18-.52.06-.24-.12-1.013-.372-1.928-1.186-.713-.635-1.194-1.418-1.334-1.658-.14-.24-.015-.37.105-.49.107-.107.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.296-.74-1.776-.194-.466-.392-.403-.54-.41-.14-.007-.3-.007-.46-.007-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.68 2.56 4.06 3.6.568.248.99.396 1.33.508.56.186 1.07.16 1.474.098.45-.07 1.386-.566 1.58-1.113.195-.546.195-1.014.136-1.112-.06-.098-.22-.16-.46-.28z" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */

interface NavbarLink {
  text: string;
  href: string;
}

interface NavbarActionProps {
  text: string;
  href: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  icon?: ReactNode;
  iconRight?: ReactNode;
  isButton?: boolean;
}

interface MobileGroup {
  label: string;
  links: NavbarLink[];
}

interface NavbarProps {
  logo?: ReactNode;
  name?: string;
  homeUrl?: string;
  mobileLinks?: NavbarLink[];
  mobileGroups?: MobileGroup[];
  actions?: NavbarActionProps[];
  showNavigation?: boolean;
  customNavigation?: ReactNode;
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export default function Navbar({
  logo = <LaunchUI />,
  homeUrl = siteConfig.homeUrl,
  mobileGroups = [
    {
      label: "Services",
      links: [
        {
          text: "AI-Driven Process Automation",
          href: siteConfig.page.AiProcessAutomation,
        },
        {
          text: "Custom Software Development",
          href: siteConfig.page.CustomSoftwareDevelopment,
        },
        {
          text: "Scalable Digital Transformation",
          href: siteConfig.page.DigitalTransformation,
        },
      ],
    },
    {
      label: "Insights",
      links: [
        { text: "Our Teams", href: siteConfig.page.team },
        { text: "Case Studies", href: siteConfig.page.casestudies },
        { text: "Blogs & News", href: siteConfig.page.blog },      
      ],
    },
  ],
  mobileLinks = [
    { text: "Our Work", href: siteConfig.page.ourwork },
    { text: "Careers", href: siteConfig.page.careers },
    { text: "About AliAzad", href: siteConfig.page.about },
    { text: "Contact Sales", href: siteConfig.page.contact },
  ],
  actions = [
    { text: "Contact Sales", href: siteConfig.page.contact, isButton: false },
    {
      text: "Talk to an Expert",
      href: siteConfig.url,
      isButton: true,
      variant: "default",
      iconRight: <ArrowRightIcon className="ml-2 size-4" />,
    },
  ],
  showNavigation = true,
  customNavigation,
  className,
}: NavbarProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const toggleGroup = (label: string) =>
    setOpenGroup((current) => (current === label ? null : label));

  const expertHref = siteConfig.calendlyUrl || "https://calendly.com/aliazadnetworks/consultation";
  const whatsappHref =
    siteConfig.whatsappUrl ||
    "https://wa.me/919636463361?text=Hi%20Aliazad%20Networks%2C%20I'd%20like%20to%20know%20more%20about%20your%20services";

  return (
    <header className={cn("sticky top-10 z-50 px-4 bg-white border-b border-gray-200", className)}>
      <div className="max-w-container relative mx-auto">
        <NavbarComponent>
          <NavbarLeft>
            <a
              href={homeUrl}
              className="flex items-center gap-2 text-xl font-bold"
            >
              {logo}
            </a>
            {showNavigation && (customNavigation || <Navigation />)}
          </NavbarLeft>
          <NavbarRight>
            {actions.map((action, index) =>
              action.isButton ? (
                <Button
                  key={index}
                  variant={action.variant || "default"}
                  asChild
                >
                  <a href={action.href}>
                    {action.icon}
                    {action.text}
                    {action.iconRight}
                  </a>
                </Button>
              ) : (
                <a
                  key={index}
                  href={action.href}
                  className="hidden text-sm md:block"
                >
                  {action.text}
                </a>
              ),
            )}
            {isMounted && (
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="shrink-0 md:hidden"
                  >
                    <Menu className="size-5" />
                    <span className="sr-only">Toggle navigation menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="top-10 z-[70] flex h-[calc(100vh-2.5rem)] flex-col p-0"
                >
                  {/* Close + brand */}
                  <div className="flex items-center justify-between border-b border-border px-6 py-4">
                    <a
                      href={homeUrl}
                      className="flex items-center gap-2 text-base font-bold"
                    >
                      {logo}
                    </a>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon" className="shrink-0">
                        <X className="size-5" />
                        <span className="sr-only">Close navigation menu</span>
                      </Button>
                    </SheetTrigger>
                  </div>

                  {/* Scrollable nav */}
                  <nav className="flex-1 overflow-y-auto px-6 py-4">
                    {/* Expandable groups */}
                    <div className="space-y-1">
                      {mobileGroups.map((group) => {
                        const isOpen = openGroup === group.label;
                        return (
                          <div key={group.label}>
                            <button
                              type="button"
                              onClick={() => toggleGroup(group.label)}
                              aria-expanded={isOpen}
                              className="flex w-full items-center justify-between rounded-md py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:text-primary"
                            >
                              {group.label}
                              <ChevronDown
                                className={cn(
                                  "size-4 text-muted-foreground transition-transform duration-200",
                                  isOpen && "rotate-180"
                                )}
                              />
                            </button>
                            <div
                              className={cn(
                                "grid overflow-hidden transition-all duration-300 ease-in-out",
                                isOpen
                                  ? "grid-rows-[1fr] opacity-100"
                                  : "grid-rows-[0fr] opacity-0"
                              )}
                            >
                              <div className="overflow-hidden">
                                <div className="ml-3 space-y-1 border-l border-border pl-4 pb-2">
                                  {group.links.map((link) => (
                                    <a
                                      key={link.href}
                                      href={link.href}
                                      className="block rounded-md py-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                                    >
                                      {link.text}
                                    </a>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Direct links */}
                    <div className="mt-2 space-y-1 border-t border-border pt-2">
                      {mobileLinks.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          className="block rounded-md py-2.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
                        >
                          {link.text}
                        </a>
                      ))}
                    </div>
                  </nav>

                  {/* Pinned bottom CTA */}
                  <div className="border-t border-border bg-white px-6 py-4">
                    <div className="flex flex-col gap-3">
                      <Button asChild size="lg" className="w-full">
                        <a
                          href={expertHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Talk to an Expert
                          <ArrowRightIcon className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                      <Button asChild variant="outline" size="lg" className="w-full">
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <WhatsAppIcon />
                          Chat on WhatsApp
                        </a>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            )}
          </NavbarRight>
        </NavbarComponent>
      </div>
    </header>
  );
}