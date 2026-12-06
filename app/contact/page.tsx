import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { GitHubIcon, LinkedInIcon } from "@/components/night/brand-icons";
import { PageHead } from "@/components/night/page-head";
import { person } from "@/lib/resume";
import { ContactForm } from "./contact-form";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Christianto Wibisono Darmawan about a role or a freelance project, on any platform or stack.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      {/* The page's dealt moment: the title ripples like water under the pointer. */}
      <PageHead
        title="Contact"
        moment="liquid-type"
        lede="Hiring, or have a project to build: mobile, web or something else? Send a message, or reach me directly."
      />
      <main id="main" className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        <ContactForm />
        <aside aria-label="Direct contact" className="space-y-8">
          <ul className="space-y-5">
            <li>
              <a href={`mailto:${person.email}`} className="group flex items-start gap-3">
                <Mail aria-hidden className="mt-0.5 size-4 text-fog" />
                <span>
                  <span className="block text-sm text-fog">Email</span>
                  <span className="m-link font-medium">{person.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={person.phoneHref} className="group flex items-start gap-3">
                <Phone aria-hidden className="mt-0.5 size-4 text-fog" />
                <span>
                  <span className="block text-sm text-fog">Phone</span>
                  <span className="m-link font-medium">{person.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={person.github.url} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3">
                <GitHubIcon aria-hidden className="mt-0.5 size-4 text-fog" />
                <span>
                  <span className="block text-sm text-fog">GitHub</span>
                  <span className="m-link font-medium">{person.github.handle}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={person.linkedin.url} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3">
                <LinkedInIcon aria-hidden className="mt-0.5 size-4 text-fog" />
                <span>
                  <span className="block text-sm text-fog">LinkedIn</span>
                  <span className="m-link font-medium">{person.linkedin.handle}</span>
                </span>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin aria-hidden className="mt-0.5 size-4 text-fog" />
              <span>
                <span className="block text-sm text-fog">Based in</span>
                <span className="font-medium">{person.location}</span>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Clock aria-hidden className="mt-0.5 size-4 text-fog" />
              <span>
                <span className="block text-sm text-fog">Time zone</span>
                <span className="font-medium">{person.timezone}</span>
              </span>
            </li>
          </ul>
          <p className="flex gap-2.5 border-t border-line pt-6 text-sm leading-relaxed text-fog">
            <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-snow" />
            {person.availability}
          </p>
        </aside>
      </main>
    </>
  );
}
