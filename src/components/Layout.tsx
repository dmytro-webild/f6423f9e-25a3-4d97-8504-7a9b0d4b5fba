import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Roger's 3D Printing"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Our Work",
              href: "#gallery"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Contact",
              href: "#contact-visit-columns"
            }
          ]}
          primaryButton={{
            text: "Request a Quote",
            href: "#contact-visit-columns"
          }}
          introDelay={1.7}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/f6423f9e-25a3-4d97-8504-7a9b0d4b5fba-1798633847356.svg"
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="default" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="Ready to make your part? Send your idea or file for a free quote."
          primaryButton={{
            text: "Email for a quote",
            href: "mailto:rogers.3d.printing@gmail.com"
          }}
          columns={[
            {
              title: "Pages",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Our Work",
                  href: "#gallery"
                },
                {
                  text: "Process",
                  href: "#process"
                },
                {
                  text: "About",
                  href: "#about"
                },
                {
                  text: "Pricing",
                  href: "#pricing"
                },
                {
                  text: "Contact",
                  href: "#contact-visit-columns"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "3D Printing",
                  href: "#services"
                },
                {
                  text: "3D Scanning",
                  href: "#services"
                },
                {
                  text: "3D Modelling",
                  href: "#services"
                },
                {
                  text: "Reverse Engineering",
                  href: "#services"
                },
                {
                  text: "Mass Production",
                  href: "#services"
                },
                {
                  text: "Printer Training",
                  href: "#services"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "19 Grangemeadow Road, L25 4SU, Gateacre",
                  href: "#contact-visit-columns"
                },
                {
                  text: "07802296522",
                  href: "tel:07802296522"
                },
                {
                  text: "+447838518949",
                  href: "tel:+447838518949"
                },
                {
                  text: "rogers.3d.printing@gmail.com",
                  href: "mailto:rogers.3d.printing@gmail.com"
                }
              ]
            }
          ]}
          wordmark="rogers3dprinting"
          city="Liverpool"
          timeZone="Europe/London"
          copyright="© 2026 Roger's 3D printing Liverpool. All rights reserved."
          logoSrc="https://storage.googleapis.com/webild/generated/logos/f6423f9e-25a3-4d97-8504-7a9b0d4b5fba-1798633847356.svg"
        />
      </footer>
    </div>
  );
}
