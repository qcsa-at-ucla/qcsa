import type { Metadata } from "next";
import Image from "next/image";
import SponsorBanner from "./sponsors/sponsor-banner";

export const metadata: Metadata = {
  title: "QECML 2027 | USC",
  description:
    "QECML 2027 — A 3 day workshop on Quantum Error Correction & Machine Learning at USC in March 2027",
  icons: {
    icon: [{ url: "/qecml/icon.png", type: "image/png", sizes: "256x256" }],
    shortcut: "/qecml/icon.png",
    apple: "/qecml/icon.png",
  },
  openGraph: {
    siteName: "QECML 2027",
    type: "website",
    title: "QECML 2027",
    description:
      "QECML 2027 — A 3 day workshop on Quantum Error Correction & Machine Learning at USC in March 2027",
    images: [
      {
        url: "/images/qecml/misc/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "QECML 2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QECML 2027",
    description:
      "QECML 2027 — A 3 day workshop on Quantum Error Correction & Machine Learning at USC in March 2027",
    images: ["/images/qecml/misc/og-image.jpg"],
  },
};

const APPLICATION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfve37oO6OVm2bpsXOMiU8FsDmfHP3qZ_FtL7hcxI3tU6nGXQ/viewform";

export default function QECMLPage() {
  return (
    <>
      <main
        id="main-content"
        className="relative overflow-hidden bg-neutral-950 text-white"
        style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
      >
        <Image
          src="/images/qecml/misc/landscape.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 15%" }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-neutral-950/45" />

        <section className="relative z-10 flex flex-col items-center px-6 pb-14 pt-10 text-center sm:pb-20 sm:pt-12">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#FFCC00] sm:text-sm sm:tracking-[0.3em]">
            Quantum Error Correction × Machine Learning
          </p>

          <div className="mt-4 flex items-center justify-center gap-6 sm:gap-14 lg:gap-20">
            <Image
              src="/images/qecml/misc/logo.png"
              alt="QCSA logo"
              width={490}
              height={509}
              priority
              className="h-12 w-auto shrink-0 brightness-0 invert sm:h-24 lg:h-32"
            />
            <h1 className="text-[clamp(3.5rem,15vw,10rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-white">
              QECML
            </h1>
            <Image
              src="/images/qecml/misc/usc-shield/PNG/RGB/Shield_RegUse_Wh_RGB.png"
              alt="USC shield"
              width={345}
              height={388}
              priority
              className="h-12 w-auto origin-center scale-[1.8] shrink-0 sm:h-24 lg:h-32"
            />
          </div>
          <p className="mt-2 text-lg font-medium text-white/90 sm:text-2xl">
            A 3-day workshop at USC
          </p>

          <div className="my-6 h-1.5 w-24 bg-[#FFCC00]" />

          <p className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            March 10 – 12, 2027
          </p>

          <a
            href={APPLICATION_FORM_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded bg-[#FFCC00] px-8 py-3.5 text-base font-extrabold uppercase tracking-[0.12em] text-[#720000] shadow-md transition hover:bg-[#990000] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#990000]"
          >
            Apply now <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <section
        aria-labelledby="timeline-heading"
        className="bg-neutral-100 px-6 py-12 text-neutral-900 sm:px-10 sm:py-16 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 sm:mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#990000]">
              Timeline
            </p>
            <h2
              id="timeline-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl"
            >
              Important dates
            </h2>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Application deadline", /* date: "January 9, 2027", */ date: "Jan 9, 2027" },
              { label: "Acceptance notification", /* date: "January 27, 2027", */ date: "TBD" },
              { label: "Registration deadline", /* date: "February 10, 2027", */ date: "TBD" },
              { label: "Late registration deadline", /* date: "February 17, 2027", */ date: "TBD" },
            ].map((milestone: { label: string; date: string; href?: string }, index) => (
              <li
                key={milestone.label}
                className="relative rounded-2xl border border-neutral-200 border-t-4 border-t-[#990000] bg-white p-5 shadow-sm sm:p-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFCC00] text-sm font-bold text-[#720000]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 min-h-12 text-lg font-bold leading-6 text-neutral-900">
                  {milestone.label}
                </h3>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-neutral-600">
                    {milestone.date}
                  </p>
                  {milestone.href && (
                    <a
                      href={milestone.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#990000] px-3 py-1 text-sm font-bold text-white transition hover:bg-[#790000]"
                    >
                      Apply now <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="sponsors-heading"
        className="bg-neutral-50 px-6 py-12 sm:px-10 sm:py-16 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <h2
            id="sponsors-heading"
            className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl"
          >
            Our sponsors
          </h2>
          <SponsorBanner />
        </div>
      </section>

      <section
        aria-labelledby="venue-heading"
        className="bg-white px-6 py-12 text-neutral-900 sm:px-10 sm:py-16 lg:px-16"
      >
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl md:h-[30rem] md:grid-rows-2">
          <div className="grid min-h-0 md:grid-cols-2">
          <div className="flex flex-col justify-center p-4 sm:p-5 lg:p-6">
            <div className="flex items-center gap-5 sm:gap-6">
            <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#990000]">
              Venue
            </p>
            <h2
              id="venue-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl"
            >
              Ginsburg Hall
            </h2>
            <p className="mt-2 text-lg leading-7 text-neutral-700">
              University of Southern California
              <br />
              Los Angeles, CA 90089
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Ginsburg+Hall%2C+Los+Angeles%2C+CA+90089"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#990000] px-5 py-3 font-bold text-white transition hover:bg-[#790000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#990000]"
            >
              Get directions <span aria-hidden="true">↗</span>
            </a>
            </div>
            </div>
          </div>

          <div className="h-[11.2rem] min-h-0 border-t border-neutral-200 md:h-auto md:border-l md:border-t-0">
            <Image
              src="/images/qecml/misc/ginsburg.jpg"
              alt="Ginsburg Hall"
              width={1200}
              height={800}
              className="h-full w-full object-cover"
            />
          </div>
          </div>

          <div className="h-[11.2rem] min-h-0 border-t border-neutral-200 sm:h-56 md:h-auto">
            <iframe
              title="Map showing Ginsburg Hall at USC"
              src="https://maps.google.com/maps?q=Ginsburg%20Hall%2C%20Los%20Angeles%2C%20CA%2090089&output=embed"
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <footer
        id="footer"
        className="bg-neutral-900 px-6 py-6 text-center text-sm font-bold uppercase tracking-[0.18em] text-white"
      >
        QECML · March 2027 · USC
      </footer>
    </>
  );
}
