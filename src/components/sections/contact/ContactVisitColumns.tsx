import { useId, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";
import { directionsHref, emailHref, filledHours, phoneHref, todayKey, type VisitDetails } from "@/components/kit/visitDetails";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactVisitColumnsProps = VisitDetails & {
  label?: string;
  title?: string;
  description?: string;
  openTitle?: string;
  findLabel?: string;
  callLabel?: string;
  writeLabel?: string;
  askTime?: boolean;
  nameLabel?: string;
  emailLabel?: string;
  dayLabel?: string;
  timeLabel?: string;
  messageLabel?: string;
  submitText?: string;
  sentText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const RADII = Array.from({ length: 13 }, (_, index) => 6 + index * 11.5);

const GRID = [
  { columns: "", lead: "" },
  { columns: "lg:grid-cols-2", lead: "" },
  { columns: "lg:grid-cols-3", lead: "" },
  { columns: "lg:grid-cols-4", lead: "" },
  { columns: "lg:grid-cols-3", lead: "lg:col-span-2" },
  { columns: "lg:grid-cols-3", lead: "" },
  { columns: "lg:grid-cols-4", lead: "lg:col-span-2" },
  { columns: "lg:grid-cols-4", lead: "" },
];

const ContactVisitColumns = ({
  label = "Contact",
  title = "Tell us about your site",
  description,
  openTitle = "Office hours",
  hours = [],
  address = "",
  phone = "",
  email = "",
  findLabel = "Find us",
  callLabel = "Call",
  writeLabel = "Write",
  askTime = false,
  nameLabel = "Name",
  emailLabel = "Email",
  dayLabel = "Day",
  timeLabel = "Time",
  messageLabel = "Message",
  submitText = "Send message",
  sentText = "Thanks, we will be in touch",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  ariaLabel,
  className,
}: ContactVisitColumnsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const form = useSiteForm();
  const uid = useId();
  const [minDay] = useState(todayKey);
  const ringRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ringRef, offset: ["start end", "end start"] });
  const ringScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.1]);
  const rows = filledHours(hours);
  const grid = GRID[Math.min(rows.length, GRID.length - 1)];
  const ways = [
    { label: findLabel, value: address, href: directionsHref(address), external: true },
    { label: callLabel, value: phone, href: phoneHref(phone), external: false },
    { label: writeLabel, value: email, href: emailHref(email), external: false },
  ].filter((way) => way.value.trim());
  const panel = ways.length > 0;
  const open = { duration: kit.slow, ease: kit.easeInOut };

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[0.5rem]">
        <div className={cn("grid grid-cols-1 gap-[clamp(1.5rem,3vw,3rem)]", !panel && "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]")}>
          <div className={cn("flex min-w-0 flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)]", panel && "lg:flex-row lg:items-end lg:justify-between")}>
            <div className="flex w-full min-w-0 flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)]">
              {label && (
                <motion.div
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.fast, ease: kit.easeInOut }}
                  className="origin-left bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground"
                >
                  <motion.p
                    initial={reduce ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: kit.fast, delay: kit.fast }}
                    className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase"
                  >
                    {label}
                  </motion.p>
                </motion.div>
              )}
              <MaskedLineReveal
                tag="h2"
                text={title}
                stagger={0.06}
                duration={kit.base}
                ease={kit.ease}
                className="max-w-[14em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
              />
            </div>
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
                className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:max-w-[22rem]"
              >
                {description}
              </motion.p>
            )}
          </div>

          <motion.div
            initial={reduce ? false : "closed"}
            whileInView="open"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className={cn("grid min-w-0 grid-cols-1 gap-[0.5rem]", panel && "lg:grid-cols-2")}
          >
            <motion.div
              variants={{ closed: { clipPath: "inset(0% 0% 0% 100%)" }, open: { clipPath: "inset(0% 0% 0% 0%)", transition: open } }}
              className="kit-card min-w-0 p-[clamp(1.25rem,2.4vw,2rem)]"
            >
              <form onSubmit={form.onSubmit} className="flex h-full flex-col gap-7">
                {form.honeypot}
                <div className="grid grid-cols-1 gap-x-[var(--gap)] gap-y-7 sm:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor={`${uid}-name`} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{nameLabel}</label>
                    <input id={`${uid}-name`} name="name" required autoComplete="name" className="min-h-11 w-full min-w-0 border-b border-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] outline-none transition-colors focus:border-foreground" />
                  </div>
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor={`${uid}-email`} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{emailLabel}</label>
                    <input id={`${uid}-email`} name="email" type="email" required autoComplete="email" className="min-h-11 w-full min-w-0 border-b border-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] outline-none transition-colors focus:border-foreground" />
                  </div>
                  {askTime && (
                    <>
                      <div className="flex min-w-0 flex-col gap-1.5">
                        <label htmlFor={`${uid}-day`} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{dayLabel}</label>
                        <input id={`${uid}-day`} name="day" type="date" min={minDay} required className="min-h-11 w-full min-w-0 appearance-none rounded-none border-b border-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] outline-none transition-colors focus:border-foreground" />
                      </div>
                      <div className="flex min-w-0 flex-col gap-1.5">
                        <label htmlFor={`${uid}-time`} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{timeLabel}</label>
                        <input id={`${uid}-time`} name="time" type="time" required className="min-h-11 w-full min-w-0 appearance-none rounded-none border-b border-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] outline-none transition-colors focus:border-foreground" />
                      </div>
                    </>
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <label htmlFor={`${uid}-message`} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{messageLabel}</label>
                  <textarea id={`${uid}-message`} name="message" required={!askTime} rows={askTime ? 2 : 4} className="w-full min-w-0 flex-1 resize-none border-b border-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] leading-[1.5] outline-none transition-colors focus:border-foreground" />
                </div>
                <div>
                  <button type="submit" disabled={form.sent || form.sending} className="btn-pair group inline-flex max-w-full items-center gap-[2px] rounded-full disabled:cursor-default">
                    <div className="btn-secondary min-h-11 min-w-0 whitespace-normal">
                      <p className="btn-label">{form.sent ? sentText : form.sending ? sendingText : form.failed ? errorText : submitText}</p>
                    </div>
                    <div className="btn-secondary size-11 shrink-0 px-0">
                      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[0.875rem] group-hover:rotate-45 group-focus-visible:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
                      </svg>
                    </div>
                  </button>
                  <p role="status" className="sr-only">{form.sent ? sentText : form.failed ? errorText : ""}</p>
                </div>
              </form>
            </motion.div>

            {panel && (
              <motion.div
                ref={ringRef}
                variants={{ closed: { clipPath: "inset(0% 100% 0% 0%)" }, open: { clipPath: "inset(0% 0% 0% 0%)", transition: open } }}
                className="relative flex min-w-0 flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-accent p-[clamp(1.25rem,2.4vw,2rem)] pt-[clamp(6rem,10vw,8rem)] text-accent-foreground"
              >
                <motion.svg viewBox="0 0 100 100" preserveAspectRatio="xMaxYMin slice" aria-hidden="true" style={{ scale: reduce ? 1 : ringScale }} className="absolute inset-0 size-full origin-top-right">
                  {RADII.map((radius, index) => (
                    <motion.path
                      key={radius}
                      d={`M 100 ${radius} A ${radius} ${radius} 0 0 1 ${100 - radius} 0`}
                      fill="none"
                      strokeWidth="5.5"
                      className="stroke-[color-mix(in_srgb,var(--accent-foreground)_10%,var(--accent))]"
                      variants={{ closed: { pathLength: 0 }, open: { pathLength: 1, transition: { duration: kit.slow, ease: kit.ease, delay: 0.3 + index * 0.05 } } }}
                    />
                  ))}
                </motion.svg>
                <ul className="relative flex flex-col gap-[clamp(1.25rem,2vw,1.75rem)]">
                  {ways.map((way) => (
                    <li key={way.href} className="min-w-0">
                      <a href={way.href} target={way.external ? "_blank" : undefined} rel={way.external ? "noopener noreferrer" : undefined} className="flex min-w-0 flex-col gap-1.5 transition-opacity duration-300 hover:opacity-70">
                        <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2]">{way.label}</p>
                        <p className="max-w-[20em] text-pretty text-[length:var(--text-body-lg)] leading-[1.2] tracking-[-0.03em] [font-family:var(--font-heading)] [overflow-wrap:anywhere]">{way.value}</p>
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </motion.div>
        </div>

        {rows.length > 0 && (
          <motion.div
            data-tone="deep"
            initial={reduce ? false : "closed"}
            whileInView="open"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="overflow-hidden rounded-[var(--radius-card)] !bg-transparent"
          >
            <div className={cn("-ml-px -mt-px grid grid-cols-1", grid.columns)}>
              <motion.div
                variants={{ closed: { clipPath: "inset(100% 0% 0% 0%)" }, open: { clipPath: "inset(0% 0% 0% 0%)", transition: open } }}
                className={cn("flex min-w-0 flex-col border-l border-t bg-background p-[clamp(1.25rem,2vw,1.75rem)]", grid.lead)}
              >
                <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.1] [overflow-wrap:anywhere]">{openTitle}</h3>
              </motion.div>
              {rows.map((row, index) => (
                <motion.dl
                  key={index}
                  variants={{ closed: { clipPath: "inset(100% 0% 0% 0%)" }, open: { clipPath: "inset(0% 0% 0% 0%)", transition: { ...open, delay: ((index + 1) % 4) * 0.07 } } }}
                  className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 border-l border-t bg-background p-[clamp(1.25rem,2vw,1.75rem)] lg:min-h-[clamp(9rem,13vw,11.5rem)] lg:flex-col lg:flex-nowrap lg:items-start lg:gap-6"
                >
                  <dt className="font-mono text-[length:var(--text-label)] uppercase leading-[1.35] text-foreground/80">{row.day}</dt>
                  <dd className="text-balance font-mono text-[length:var(--text-body-lg)] leading-[1.2] tabular-nums tracking-[-0.03em]">{row.hours}</dd>
                </motion.dl>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ContactVisitColumns;
