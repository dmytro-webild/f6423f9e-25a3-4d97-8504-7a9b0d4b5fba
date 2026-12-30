import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import ProcessDottedSteps from "@/components/sections/features/ProcessDottedSteps";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import PricingGlyphPlans from "@/components/sections/pricing/PricingGlyphPlans";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import ContactVisitColumns from "@/components/sections/contact/ContactVisitColumns";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="©rogers3dprinting"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Turn your ideas into physical parts."
          description="Custom 3D printing, scanning, modelling, and small-batch manufacturing in Liverpool for prototypes and production runs."
          primaryButton={{
            text: "Request a quote",
            href: "#contact-visit-columns"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3MwWImO84zMb7VB3Y9w1lmKITmO/site/a4c2c131-61e7-47ae-997a-20080348e827.webp"
          imageAlt="All Videos"
          introDelay={1.7}
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="From digital file to finished part."
          linkText="Get a quote"
          items={[
            {
              title: "3D Printing",
              description: "PLA printing for functional prototypes and end-use parts.",
              facts: [
                "PLA filament prototyping",
                "Functional one-off pieces",
                "End-use custom parts"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwWImO84zMb7VB3Y9w1lmKITmO/site/ace042bf-47a0-4b71-b386-897205eac8fb.webp",
              imageAlt: "A 3D printer in the process of printing a complex figure.",
              href: "#contact-visit-columns"
            },
            {
              title: "3D Scanning",
              description: "Digital capture of objects for accurate replication.",
              facts: [
                "Physical object capture",
                "Ready for modification",
                "Accurate digital replicas"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwWImO84zMb7VB3Y9w1lmKITmO/site/01dcd047-561d-4abe-a032-6aa44ccdb960.webp",
              imageAlt: "A 3D scanner device next to a computer screen showing a gear.",
              href: "#contact-visit-columns"
            },
            {
              title: "3D Modelling",
              description: "Custom CAD design from sketches, measurements, or concepts.",
              facts: [
                "Built from your sketches",
                "Custom CAD geometry",
                "Print-ready digital files"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwWImO84zMb7VB3Y9w1lmKITmO/site/9e399740-4e73-43a3-808c-36e7a121f5d8.webp",
              imageAlt: "A person working on a 3D model of a guitar on computers.",
              href: "#contact-visit-columns"
            },
            {
              title: "Reverse Engineering",
              description: "Recreate worn or discontinued parts with exact geometry.",
              facts: [
                "Replace worn components",
                "Match discontinued parts",
                "Legacy part replication"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwWImO84zMb7VB3Y9w1lmKITmO/site/c37d67a0-d509-46e0-a356-d2742b02bcb7.webp",
              imageAlt: "A close-up of several British one pound coins.",
              href: "#contact-visit-columns"
            },
            {
              title: "Mass Production",
              description: "Repeatable small-batch production for ready products.",
              facts: [
                "Small-batch repeatability",
                "Consistent finished parts",
                "Ready to scale smoothly"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/people-taking-care-warehouse-logistics_23-2149128337.jpg",
              imageAlt: "People taking care of warehouse logistics",
              href: "#contact-visit-columns"
            },
            {
              title: "Printer Training",
              description: "Practical guidance to set up and run your printer.",
              facts: [
                "Machine setup guidance",
                "Hands-on troubleshooting",
                "Day-to-day running tips"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwWImO84zMb7VB3Y9w1lmKITmO/site/46319df1-717e-47e6-8b55-b227e9d58aa3.webp",
              imageAlt: "A 3D printer creating a white lattice-structured skull model.",
              href: "#contact-visit-columns"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Built for real-world use"
          hoverLabel="View project"
          button={{
            text: "Request a quote",
            href: "#contact-visit-columns"
          }}
          items={[
            {
              title: "Autistic hair cutting aid",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-silver-cup-trophies_23-2149458767.jpg",
              imageAlt: "Close-up of silver cup trophies"
            },
            {
              title: "Strongest Man trophies",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwWImO84zMb7VB3Y9w1lmKITmO/site/fd9a8b67-563d-4977-beb7-b3abd2498dab.webp",
              imageAlt: "A close-up of a 3D printer container with a printed object."
            },
            {
              title: "Kia camera cleaner",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwWImO84zMb7VB3Y9w1lmKITmO/site/3c0cba8b-19e1-4c65-8415-cc3297ce38a0.webp",
              imageAlt: "A car's backup camera view showing parking lines on a screen."
            },
            {
              title: "Custom prototype",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwWImO84zMb7VB3Y9w1lmKITmO/site/64fd9fd4-eafe-4289-89ba-1e130a8d0864.webp",
              imageAlt: "Multiple yellow 3D printed ruler-like measuring tools on a table."
            },
            {
              title: "Small batch parts",
              imageSrc: "https://img.b2bpic.net/free-photo/architectural-blueprints_1359-431.jpg",
              imageAlt: "Architectural blueprints"
            },
            {
              title: "Educational models",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-microperforated-sheets-still-life_23-2150260345.jpg",
              imageAlt: "Top view microperforated sheets still life"
            },
            {
              title: "Reverse engineering",
              imageSrc: "https://img.b2bpic.net/free-photo/architectural-blueprints_1359-430.jpg",
              imageAlt: "Architectural blueprints"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessDottedSteps" data-webild-section-id="ProcessDottedSteps-1" data-section="process">
        <ProcessDottedSteps
          tag="How it works"
          title="Four steps from idea to delivery"
          description="Clear, straightforward manufacturing with no guesswork."
          items={[
            {
              title: "Submit",
              description: [
                "Submit your idea or 3D file by email or phone.",
                "A sketch, reference photo, broken part, or CAD model gives us everything needed to review your project."
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/architectural-blueprints_1359-434.jpg",
              imageAlt: "Architectural blueprints"
            },
            {
              title: "Quote",
              description: "Receive a clear quote tailored to your part, chosen material, and quantity, with no obligation and no guesswork before work begins.",
              imageSrc: "https://img.b2bpic.net/free-photo/designer-using-3d-printer_23-2150942023.jpg",
              imageAlt: "Designer using a 3d printer"
            },
            {
              title: "Approve",
              description: [
                "Approve the design and begin printing once every detail fits your brief.",
                "We prepare your digital model carefully so dimensions, fit, and surface finish match the intended use."
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/metal-preparations-are-ready-following-stage-processing_645730-120.jpg",
              imageAlt: "metal parts ready for processing"
            },
            {
              title: "Deliver",
              description: "Production and delivery to your door, whether you need a single prototype or a repeat batch, finished and checked ready for real-world use.",
              imageSrc: "https://img.b2bpic.net/free-photo/red-steel-tool-box-garage_613910-13498.jpg",
              imageAlt: "Red steel tool box in a garage."
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Why Roger"
          title="Hands-on since 2008, what started with a small toy for my little brother grew into years of problem-solving where you deal directly with me from first sketch to finished batch."
          button={{
            text: "Request a quote",
            href: "#contact-visit-columns"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3MwWImO84zMb7VB3Y9w1lmKITmO/site/a711905c-016f-4a06-a4f7-c6d74746603e.webp"
          imageAlt="A person inspecting a 3D printed object near a printer."
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlyphPlans" data-webild-section-id="PricingGlyphPlans-1" data-section="pricing">
        <PricingGlyphPlans
          label="Pricing"
          title="Pricing by print time or batch"
          description="Straightforward rates for one-off prints and custom quotes for larger runs."
          items={[
            {
              title: "Standard",
              price: "£1/hr",
              description: "Covers print time and essential post-processing for standard jobs.",
              features: [
                "PLA printing",
                "Surface smoothing",
                "Edge finishing",
                "Basic painting"
              ],
              button: {
                text: "Get a quote",
                href: "#contact-visit-columns"
              }
            },
            {
              title: "Production",
              price: "Custom",
              description: "Tailored pricing for mass production and small-batch manufacturing.",
              features: [
                "Batch planning",
                "Quality checks",
                "Scalable volume",
                "Priority delivery"
              ],
              button: {
                text: "Request a quote",
                href: "#contact-visit-columns"
              }
            },
            {
              title: "Scan & Design",
              price: "Custom",
              description: "Quoted per project for scanning, modelling, and reverse engineering.",
              features: [
                "3D scanning",
                "3D modelling",
                "Reverse engineering",
                "Free project quote"
              ],
              button: {
                text: "Talk to us",
                href: "#contact-visit-columns"
              }
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaPlusBand" data-webild-section-id="CtaPlusBand-1" data-section="cta">
        <CtaPlusBand
          label="Free quote"
          title="Have a part to prototype or produce?"
          primaryButton={{
            text: "Request a quote",
            href: "#contact-visit-columns"
          }}
          secondaryButton={{
            text: "View our work",
            href: "#gallery"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="Client feedback from Liverpool"
          description="Feedback on custom prints, prototypes, and training sessions from our Liverpool customers."
          items={[
            {
              name: "Lauren Shaw",
              role: "Product designer, Liverpool",
              quote: "Roger turned my rough sketch into a clean 3D model and printed a working prototype that fitted first time.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-woman-repairing-computer-chips_23-2150881010.jpg",
              imageAlt: "Close up on woman repairing computer chips"
            },
            {
              name: "Luke Walsh",
              role: "Classic car restorer",
              quote: "He scanned our broken trim clip and reverse engineered a spare part that matches the original housing neatly.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-industrial-worker-operating-cnc-machine-thinking-something_637285-4178.jpg",
              imageAlt: "Young industrial worker operating a CNC machine and thinking of something"
            }
          ]}
        />
      </div>

      <div id="contact-visit-columns" data-webild-section="ContactVisitColumns" data-webild-section-id="ContactVisitColumns-1" data-section="contact-visit-columns">
        <ContactVisitColumns
          label="Contact"
          title="Request a free quote"
          openTitle="Direct contact"
          findLabel="Find us"
          callLabel="Call"
          writeLabel="Email"
          nameLabel="Your name"
          emailLabel="Email"
          dayLabel="Day"
          timeLabel="Time"
          messageLabel="Describe your part or idea"
          submitText="Send quote request"
          sentText="Thanks, we will be in touch"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          address="19 Grangemeadow Road, L25 4SU, Gateacre"
          phone="07802296522"
          email="rogers.3d.printing@gmail.com"
          hours={[]}
          askTime={false}
        />
      </div>
    </>
  );
}
