import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";

type SectionLink = {
  label: string;
  href: string;
};

type Service = {
  title: string;
  description: string;
  image: string;
  features: string[];
};

type FleetCategory = "Saloon" | "SUV / 4x4" | "Executive" | "Bus / Van" | "Luxury EV" | "Exotic Sports" | "Luxury SUV" | "Economy Hybrid" | "Standard EV" | "Utility Truck" | "Commercial Van";

type FleetVehicle = {
  name: string;
  category: FleetCategory;
  image: string;
  rate: string;
  seats: string;
  transmission: string;
  fuel: string;
  useCase: string;
};

type InfoCardProps = {
  icon: ReactNode;
  title: string;
  text: string;
};

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

const phoneDisplay = "+233 24 320 8436";
const phoneLink = "tel:+233243208436";
const directionsLink = "https://maps.google.com/?q=Sir+Charles+Quist+St+and+Angola+Ave,+Accra,+Ghana";

const sectionLinks: SectionLink[] = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Fleet", href: "fleet" },
  { label: "Services", href: "services" },
  { label: "Reviews", href: "reviews" },
  { label: "Contact", href: "contact" },
];

const services: Service[] = [
  {
    title: "Saloon Cars",
    description:
      "Comfortable, stylish saloon vehicles for daily movement, airport pickups, office runs, and personal errands around Accra.",
    image:
      "https://images.pexels.com/photos/15535501/pexels-photo-15535501.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
    features: ["Reliable city travel", "Clean, modern interiors", "Ideal for individuals"],
  },
  {
    title: "4x4 Rentals",
    description:
      "Spacious and capable vehicles for business use, family outings, longer trips, and customers who want extra comfort and road presence.",
    image:
      "https://images.pexels.com/photos/7154532/pexels-photo-7154532.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
    features: ["More space", "Comfort-focused travel", "Great for groups and luggage"],
  },
  {
    title: "Bus Hire",
    description:
      "Practical bus rental support for organizations, events, staff movement, and group transportation needs in and around Accra.",
    image:
      "https://images.pexels.com/photos/35831381/pexels-photo-35831381.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
    features: ["Group transport", "Business-friendly option", "Suitable for events and teams"],
  },
];

const fleetCategories: Array<"All" | FleetCategory> = ["All", "Saloon", "SUV / 4x4", "Executive", "Bus / Van", "Luxury EV", "Exotic Sports", "Luxury SUV", "Economy Hybrid", "Standard EV", "Utility Truck", "Commercial Van"];

const fleetVehicles: FleetVehicle[] = [
  {
    name: "Toyota Corolla",
    category: "Saloon",
    image: "/toyota corolla.jpg",
    rate: "From GHS 450 / day",
    seats: "4 seats",
    transmission: "Automatic",
    fuel: "Petrol",
    useCase: "Ideal for everyday city rides, office runs, and personal travel in Accra.",
  },
  {
    name: "Honda Civic",
    category: "Saloon",
    image: "/Honda Civic.jpg",
    rate: "From GHS 470 / day",
    seats: "4 seats",
    transmission: "Automatic",
    fuel: "Petrol",
    useCase: "A sleek and practical option for business meetings and comfortable daily movement.",
  },
  {
    name: "Mercedes C-Class",
    category: "Executive",
    image: "/Mercedes C-Class.jpg",
    rate: "From GHS 750 / day",
    seats: "4 seats",
    transmission: "Automatic",
    fuel: "Petrol",
    useCase: "Best for executive pickups, special occasions, and premium business travel.",
  },
  {
    name: "Maserati Sedan",
    category: "Executive",
    image: "/Maserati Sedan.jpg",
    rate: "From GHS 900 / day",
    seats: "4 seats",
    transmission: "Automatic",
    fuel: "Petrol",
    useCase: "A bold executive ride for events, VIP movement, and stylish weekend bookings.",
  },
  {
    name: "Toyota Fortuner",
    category: "SUV / 4x4",
    image: "/Toyota Fortuner.jpg",
    rate: "From GHS 850 / day",
    seats: "5 seats",
    transmission: "Automatic",
    fuel: "Diesel",
    useCase: "Great for family trips, longer journeys, and customers who want extra comfort and space.",
  },
  {
    name: "Nissan X-Trail",
    category: "SUV / 4x4",
    image: "/Nissan X-Trail.jpg",
    rate: "From GHS 820 / day",
    seats: "5 seats",
    transmission: "Automatic",
    fuel: "Petrol",
    useCase: "Suitable for airport pickups, family movement, and business transport with luggage.",
  },
  {
    name: "Hyundai H1",
    category: "Bus / Van",
    image: "/Hyundai H1.jpg",
    rate: "From GHS 1,050 / day",
    seats: "9 seats",
    transmission: "Manual",
    fuel: "Diesel",
    useCase: "Useful for airport transfers, team transport, and moving small groups comfortably.",
  },
  {
    name: "Toyota Coaster",
    category: "Bus / Van",
    image: "/Toyota Coaster.jpg",
    rate: "From GHS 1,600 / day",
    seats: "18+ seats",
    transmission: "Manual",
    fuel: "Diesel",
    useCase: "Perfect for event guests, staff transportation, church trips, and organized group travel.",
  },
  {
    name: "Tesla Model S Plaid",
    category: "Luxury EV",
    image: "/Tesla Model S Plaid.jpg",
    rate: "From GHS 2,250 / day",
    seats: "5 seats",
    transmission: "Automatic",
    fuel: "Electric",
    useCase: "Premium rental for tech-savvy travelers and luxury seekers.",
  },
  {
    name: "Porsche 911 Carrera",
    category: "Exotic Sports",
    image: "/Porsche 911 Carrera.jpg",
    rate: "From GHS 3,750 / day",
    seats: "4 seats",
    transmission: "Automatic (PDK)",
    fuel: "Gasoline",
    useCase: "Weekend thrill and unforgettable driving experience.",
  },
  {
    name: "Range Rover Autobiography",
    category: "Luxury SUV",
    image: "/Range Rover Autobiography.jpg",
    rate: "From GHS 2,700 / day",
    seats: "5 seats",
    transmission: "Automatic",
    fuel: "Mild Hybrid",
    useCase: "VIP chauffeur service and luxury family outings.",
  },
  {
    name: "Toyota Prius",
    category: "Economy Hybrid",
    image: "/Toyota Prius.jpg",
    rate: "From GHS 675 / day",
    seats: "5 seats",
    transmission: "Automatic (e-CVT)",
    fuel: "Hybrid",
    useCase: "Budget-friendly city rides with eco-conscious travel.",
  },
  {
    name: "Hyundai Ioniq 5",
    category: "Standard EV",
    image: "/Hyundai Ioniq 5.jpg",
    rate: "From GHS 975 / day",
    seats: "5 seats",
    transmission: "Automatic",
    fuel: "Electric",
    useCase: "Eco-friendly car-sharing for sustainable urban mobility.",
  },
  {
    name: "Ford F-150 Lightning",
    category: "Utility Truck",
    image: "/Ford F-150 Lightning.jpg",
    rate: "From GHS 1,275 / day",
    seats: "5 seats",
    transmission: "Automatic",
    fuel: "Electric",
    useCase: "Corporate enterprise and business logistics needs.",
  },
  {
    name: "Mercedes-Benz Sprinter",
    category: "Commercial Van",
    image: "/Mercedes-Benz Sprinter Cargo Van.jpg",
    rate: "From GHS 1,650 / day",
    seats: "3 seats",
    transmission: "Automatic",
    fuel: "Diesel",
    useCase: "Logistics, moving services, and commercial transport.",
  },
];

const whyChooseUs = [
  {
    title: "Open 24 hours",
    text: "Customers can reach Oliver Car Rentals at any time for enquiries, scheduling, and urgent transport needs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l3 2" />
      </svg>
    ),
  },
  {
    title: "Trusted locally",
    text: "Listed across major Ghana business directories and rated 5.0 on Google, helping customers book with confidence.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M12 3l2.7 5.48 6.05.88-4.38 4.27 1.03 6.04L12 16.8l-5.4 2.87 1.03-6.04L3.25 9.36l6.05-.88L12 3Z" />
      </svg>
    ),
  },
  {
    title: "19+ years of experience",
    text: "Directory listings highlight a long-standing presence serving individuals and businesses in Accra.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M4 18V8l8-4 8 4v10l-8 4-8-4Z" />
        <path d="M12 8v8" />
        <path d="M8.5 10.5 12 8l3.5 2.5" />
      </svg>
    ),
  },
  {
    title: "For personal and business use",
    text: "Whether you need a vehicle for everyday use, company movement, or a group trip, Oliver Car Rentals can help.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M3 18h18" />
        <path d="M5 18v-6.5A2.5 2.5 0 0 1 7.5 9h9A2.5 2.5 0 0 1 19 11.5V18" />
        <path d="M9 9V7.5A2.5 2.5 0 0 1 11.5 5h1A2.5 2.5 0 0 1 15 7.5V9" />
      </svg>
    ),
  },
];

const businessListings = [
  {
    name: "Google Business Profile",
    detail: "5.0 rating from 1 review • Open 24 hours",
    link: directionsLink,
  },
  {
    name: "GhanaYello",
    detail: "Reliable car rentals for individuals and businesses in Accra",
    link: "https://www.ghanayello.com/company/57653/OLIVER_CAR_RENTALS",
  },
  {
    name: "SeekGhana",
    detail: "Serving customers for the past 19 years with 4x4, saloon and bus rentals",
    link: "https://seekghana.com/listing/oliver-car-rentals",
  },
  {
    name: "Africa Listings",
    detail: "Reliable car rental agency at Sir Charles Quist St & Angola Ave, Accra",
    link: "https://www.africalistings.com/ghana/accra/automotive-transport/oliver-car-rentals",
  },
];

function SectionTitle({ eyebrow, title, description, align = "left" }: SectionTitleProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.32em] text-[#d4aa55]">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-[#c9c2b1] sm:text-lg">{description}</p>
    </div>
  );
}

function InfoCard({ icon, title, text }: InfoCardProps) {
  return (
    <div className="luxury-sheen rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.22)] backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#d4aa55]/40">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d4aa55]/30 bg-[#d4aa55]/10 text-[#d4aa55]">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[#bcb4a3]">{text}</p>
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navSolid, setNavSolid] = useState(false);
  const [formNotice, setFormNotice] = useState("");
  const [selectedFleetCategory, setSelectedFleetCategory] = useState<"All" | FleetCategory>("All");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");

  useEffect(() => {
    const handleScroll = () => setNavSolid(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const heroActions = useMemo(
    () => ({
      call: phoneLink,
      directions: directionsLink,
    }),
    [],
  );

  const filteredFleet = useMemo(
    () =>
      selectedFleetCategory === "All"
        ? fleetVehicles
        : fleetVehicles.filter((vehicle) => vehicle.category === selectedFleetCategory),
    [selectedFleetCategory],
  );

  const whatsappNumber = "233243208436";

  const buildWhatsAppLink = (message: string) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  const handleChatSend = () => {
    const prefillMessage = `Hi! 👋 I'm interested in renting a car from Oliver Car Rentals. ${chatMessage ? `Message: ${chatMessage}` : ""} Please share available options and pricing.`;
    window.open(buildWhatsAppLink(prefillMessage), "_blank", "noopener,noreferrer");
    setChatMessage("");
    setChatOpen(false);
  };

  const handleEnquirySubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const enquiry = [
      "Oliver Car Rentals enquiry",
      `Name: ${name || "Not provided"}`,
      `Phone: ${phone || "Not provided"}`,
      `Service needed: ${service || "General enquiry"}`,
      `Message: ${message || "No extra message"}`,
      `Call back: ${phoneDisplay}`,
      `Location: Sir Charles Quist St & Angola Ave, Accra, Ghana`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(enquiry);
      setFormNotice("Your enquiry summary has been copied. Please call Oliver Car Rentals to confirm your request.");
    } catch {
      setFormNotice("Your enquiry is ready. Please call Oliver Car Rentals to confirm your request.");
    }

    event.currentTarget.reset();
  };

  const primaryButtonClass =
    "inline-flex items-center justify-center rounded-full border border-[#d4aa55] bg-[#d4aa55] px-6 py-3 text-sm font-semibold text-black transition duration-300 hover:-translate-y-1 hover:bg-[#ebc978] hover:shadow-[0_18px_45px_rgba(212,170,85,0.2)]";
  const secondaryButtonClass =
    "inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-[#d4aa55]/40 hover:bg-white/[0.08]";

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050505] text-[#f7f1e3]">
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at top, rgba(212,170,85,0.12), transparent 30%), radial-gradient(circle at bottom right, rgba(212,170,85,0.08), transparent 22%)",
        }}
      />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-96 soft-grid opacity-40" />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          navSolid ? "border-b border-white/10 bg-[#070707]/88 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button className="flex items-center gap-3 text-left" onClick={() => scrollToSection("home")}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d4aa55]/40 bg-[#d4aa55]/10 text-lg font-semibold text-[#f5dfab]">
              O
            </div>
            <div>
              <p className="font-display text-xl text-white">Oliver Car Rentals</p>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#b9ab87]">Accra, Ghana</p>
            </div>
          </button>

          <nav className="hidden items-center gap-8 md:flex">
            {sectionLinks.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-sm font-medium text-[#ddd4c1] transition hover:text-[#f0d690]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a href={phoneLink} className={primaryButtonClass}>
              Call Now
            </a>
          </div>

          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white md:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              {mobileMenuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen ? (
          <div className="border-t border-white/10 bg-[#080808]/95 px-4 py-5 backdrop-blur-xl md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-3">
              {sectionLinks.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-sm font-medium text-[#ddd4c1]"
                >
                  {item.label}
                </button>
              ))}
              <a href={phoneLink} className={`${primaryButtonClass} mt-2 w-full`}>
                Call Now
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main className="relative z-10">
        <section id="home" className="scroll-mt-28 px-4 pt-28 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 pb-16 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-24 lg:pt-14">
            <div className="section-fade is-visible max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4aa55]/25 bg-[#d4aa55]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#efd89f]">
                <span className="h-2 w-2 rounded-full bg-[#d4aa55]" />
                Open 24 hours • 5.0 Google rating
              </div>
              <h1 className="font-display text-5xl leading-none text-white sm:text-6xl lg:text-7xl">
                Reliable Car Rentals in <span className="gold-text">Accra</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#c9c2b1] sm:text-lg">
                Oliver Car Rentals provides dependable transport solutions for individuals, families, companies,
                and groups. From saloon cars to 4x4s and buses, the company helps customers move with ease from
                a convenient Accra location.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a href={heroActions.call} className={primaryButtonClass}>
                  Call {phoneDisplay}
                </a>
                <a href={heroActions.directions} target="_blank" rel="noreferrer" className={secondaryButtonClass}>
                  Get Directions
                </a>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
                  <p className="font-display text-2xl text-white">5.0</p>
                  <p className="mt-2 text-sm leading-6 text-[#bcb4a3]">Google rating from 1 review</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
                  <p className="font-display text-2xl text-white">24/7</p>
                  <p className="mt-2 text-sm leading-6 text-[#bcb4a3]">Open all day, every day</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
                  <p className="font-display text-2xl text-white">19+</p>
                  <p className="mt-2 text-sm leading-6 text-[#bcb4a3]">Years serving Accra customers</p>
                </div>
              </div>
            </div>

            <div className="section-fade is-visible relative lg:pl-8">
              <div className="gold-ring luxury-sheen relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/30">
                <img
                  src="https://images.pexels.com/photos/11139399/pexels-photo-11139399.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1400"
                  alt="Luxury rental vehicle parked in a modern setting"
                  className="h-[520px] w-full object-cover object-center transition duration-[1600ms] hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/15" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <div className="rounded-[1.6rem] border border-white/10 bg-black/45 p-5 backdrop-blur-md">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-[#d4aa55]">Location</p>
                        <h2 className="mt-2 font-display text-2xl text-white">Sir Charles Quist St & Angola Ave</h2>
                      </div>
                      <div className="rounded-full border border-[#d4aa55]/30 bg-[#d4aa55]/10 px-4 py-2 text-sm font-semibold text-[#f3d995]">
                        Accra, Ghana
                      </div>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-3 text-sm text-[#ddd3be]">
                      <span className="rounded-full border border-white/10 px-3 py-2">Saloon cars</span>
                      <span className="rounded-full border border-white/10 px-3 py-2">4x4 rentals</span>
                      <span className="rounded-full border border-white/10 px-3 py-2">Bus hire</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="float-card absolute -bottom-5 left-4 rounded-[1.5rem] border border-white/10 bg-[#0d0d0d]/90 p-4 shadow-[0_20px_45px_rgba(0,0,0,0.35)] backdrop-blur-lg sm:left-8">
                <p className="text-xs uppercase tracking-[0.24em] text-[#c7b07a]">Call to book</p>
                <p className="mt-1 text-sm text-white">Fast support at {phoneDisplay}</p>
              </div>
              <div className="float-card absolute -right-2 top-6 rounded-[1.5rem] border border-[#d4aa55]/20 bg-[#d4aa55]/10 p-4 text-sm text-[#f4dfa7] shadow-[0_18px_45px_rgba(0,0,0,0.28)] backdrop-blur-lg sm:right-6">
                Individuals • Businesses • Groups
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="section-fade gold-ring rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm lg:p-10" data-reveal>
              <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d4aa55]">Business overview</p>
                  <h2 className="mt-4 font-display text-3xl leading-tight text-white sm:text-4xl">
                    A trusted local car rental company for everyday and business travel.
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-[#c9c2b1]">
                    Based in Accra, Oliver Car Rentals serves people looking for practical, reliable transport.
                    Listings describe the company as a dependable choice for both individuals and businesses,
                    with options that range from saloon cars to 4x4 vehicles and buses.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] border border-white/10 bg-black/30 p-5">
                    <p className="text-sm uppercase tracking-[0.2em] text-[#bda86f]">Status</p>
                    <p className="mt-2 font-display text-3xl text-white">Open</p>
                    <p className="mt-2 text-sm text-[#bcb4a3]">Available 24 hours</p>
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-black/30 p-5">
                    <p className="text-sm uppercase tracking-[0.2em] text-[#bda86f]">Focus</p>
                    <p className="mt-2 font-display text-3xl text-white">Rental</p>
                    <p className="mt-2 text-sm text-[#bcb4a3]">Cars, 4x4s and buses</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="section-fade relative" data-reveal>
              <div className="gold-ring overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
                <img
                  src="https://images.pexels.com/photos/11139413/pexels-photo-11139413.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"
                  alt="Vehicle interior showing comfort and cleanliness"
                  className="h-full min-h-[440px] w-full object-cover"
                />
              </div>
              <div className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] border border-white/10 bg-black/55 p-5 backdrop-blur-lg">
                <p className="text-sm uppercase tracking-[0.24em] text-[#d4aa55]">Serving Accra</p>
                <p className="mt-2 text-sm leading-7 text-[#e8dfca]">
                  Conveniently located near Sir Charles Quist Street and Angola Avenue, making it easy for customers
                  to find and contact the business.
                </p>
              </div>
            </div>

            <div className="section-fade" data-reveal>
              <SectionTitle
                eyebrow="About Oliver Car Rentals"
                title="Built around reliability, accessibility, and local experience"
                description="Oliver Car Rentals has been described in business listings as a long-running Accra rental company serving many companies and individuals. The brand is positioned as a practical and dependable option for customers who want straightforward transport support."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                  <p className="font-display text-3xl text-white">Individuals</p>
                  <p className="mt-2 text-sm leading-7 text-[#bdb5a4]">
                    Suitable for personal trips, errands, airport pickups, and day-to-day movement.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                  <p className="font-display text-3xl text-white">Businesses</p>
                  <p className="mt-2 text-sm leading-7 text-[#bdb5a4]">
                    A useful option for company transportation, meetings, logistics, and visiting staff.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                  <p className="font-display text-3xl text-white">Flexible Fleet</p>
                  <p className="mt-2 text-sm leading-7 text-[#bdb5a4]">
                    Offers saloon cars, 4x4 vehicles, and buses to suit different group sizes and purposes.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                  <p className="font-display text-3xl text-white">Accessible</p>
                  <p className="mt-2 text-sm leading-7 text-[#bdb5a4]">
                    Customers can contact the company directly by phone and get directions easily from Google Maps.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="fleet" className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="section-fade flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between" data-reveal>
              <SectionTitle
                eyebrow="Fleet"
                title="Explore different cars available for rental"
                description="Browse a mix of saloon cars, executive options, SUVs, and buses for different travel needs across Accra."
              />

              <div className="flex flex-wrap gap-3">
                {fleetCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedFleetCategory(category)}
                    className={`rounded-full border px-5 py-3 text-sm font-medium transition ${
                      selectedFleetCategory === category
                        ? "border-[#d4aa55] bg-[#d4aa55] text-black"
                        : "border-white/10 bg-white/[0.03] text-[#ddd4c1] hover:border-[#d4aa55]/40 hover:text-[#f1d89b]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {filteredFleet.map((vehicle) => (
                <article
                  key={vehicle.name}
                  className="section-fade luxury-sheen overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-[0_22px_50px_rgba(0,0,0,0.24)] backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:border-[#d4aa55]/40"
                  data-reveal
                >
                  <div className="relative overflow-hidden">
                    <img src={vehicle.image} alt={vehicle.name} className="h-64 w-full object-cover transition duration-700 hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/50 px-3 py-2 text-xs uppercase tracking-[0.22em] text-[#f3dca4] backdrop-blur-sm">
                      {vehicle.category}
                    </div>
                    <div className="absolute bottom-4 left-4 rounded-full border border-[#d4aa55]/25 bg-[#d4aa55]/10 px-3 py-2 text-xs uppercase tracking-[0.22em] text-[#f4dfa7] backdrop-blur-sm">
                      {vehicle.rate}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-2xl text-white">{vehicle.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#bdb5a4]">{vehicle.useCase}</p>

                    <div className="mt-5 grid grid-cols-3 gap-3 text-center text-sm text-[#ddd4c1]">
                      <div className="rounded-2xl border border-white/10 px-3 py-3">{vehicle.seats}</div>
                      <div className="rounded-2xl border border-white/10 px-3 py-3">{vehicle.transmission}</div>
                      <div className="rounded-2xl border border-white/10 px-3 py-3">{vehicle.fuel}</div>
                    </div>

                    <div className="mt-6 flex gap-3">
                      <a href={phoneLink} className={`${primaryButtonClass} flex-1`}>
                        Book {vehicle.name}
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="section-fade" data-reveal>
              <SectionTitle
                eyebrow="Services"
                title="Vehicle rental options for different travel needs"
                description="Oliver Car Rentals offers a straightforward range of vehicle categories for solo travellers, families, business clients, and organized groups."
                align="center"
              />
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="section-fade luxury-sheen overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-[0_22px_50px_rgba(0,0,0,0.24)] backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:border-[#d4aa55]/40"
                  data-reveal
                >
                  <div className="relative overflow-hidden">
                    <img src={service.image} alt={service.title} className="h-64 w-full object-cover transition duration-700 hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 rounded-full border border-[#d4aa55]/30 bg-black/55 px-3 py-2 text-xs uppercase tracking-[0.22em] text-[#f2d89b] backdrop-blur-sm">
                      Available on request
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-2xl text-white">{service.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#bdb5a4]">{service.description}</p>
                    <div className="mt-5 flex flex-wrap gap-3 text-sm text-[#d9d0be]">
                      {service.features.map((feature) => (
                        <span key={feature} className="rounded-full border border-white/10 px-3 py-2">
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex gap-3">
                      <a href={phoneLink} className={`${primaryButtonClass} flex-1`}>
                        Call to Book
                      </a>
                      <a href={directionsLink} target="_blank" rel="noreferrer" className={`${secondaryButtonClass} flex-1`}>
                        Directions
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="section-fade" data-reveal>
              <SectionTitle
                eyebrow="Why choose Oliver"
                title="A practical rental option with strong local trust signals"
                description="The business profile suggests a simple value proposition: reliable rentals, an easy-to-find location, 24-hour availability, and service for both personal and professional transport needs."
              />
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {whyChooseUs.map((item) => (
                <div key={item.title} className="section-fade" data-reveal>
                  <InfoCard icon={item.icon} title={item.title} text={item.text} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="section-fade gold-ring overflow-hidden rounded-[2rem] border border-[#d4aa55]/25 bg-[linear-gradient(135deg,rgba(212,170,85,0.16),rgba(255,255,255,0.03))] p-8 backdrop-blur-sm lg:p-10" data-reveal>
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#f7e1a8]">Reviews & listings</p>
                  <h3 className="mt-4 font-display text-3xl text-white sm:text-4xl">Visible across trusted local platforms</h3>
                  <p className="mt-4 text-base leading-8 text-[#f5edd9]/80">
                    Oliver Car Rentals appears in Google results and several Ghana-focused business directories. This
                    helps first-time customers verify the business, location, and contact information before they call.
                  </p>
                  <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-black/25 p-6">
                    <p className="text-sm uppercase tracking-[0.22em] text-[#f4dfa7]">Google summary</p>
                    <p className="mt-3 font-display text-5xl text-white">5.0</p>
                    <p className="mt-2 text-sm text-[#f5edd9]/80">Based on 1 Google review</p>
                  </div>
                </div>

                <div className="grid gap-4">
                  {businessListings.map((item) => (
                    <a
                      key={item.name}
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#d4aa55]/40 hover:bg-black/30"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-lg font-semibold text-white">{item.name}</p>
                          <p className="mt-2 text-sm leading-7 text-[#efe7d3]/75">{item.detail}</p>
                        </div>
                        <span className="rounded-full border border-[#d4aa55]/20 bg-[#d4aa55]/10 px-3 py-2 text-xs uppercase tracking-[0.2em] text-[#f4dfa7]">
                          Visit
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="section-fade" data-reveal>
              <SectionTitle
                eyebrow="Contact"
                title="Call, visit, or send an enquiry"
                description="Use the details below to reach Oliver Car Rentals directly or plan your route to the office in Accra."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d4aa55]">Phone</p>
                  <a href={phoneLink} className="mt-3 block text-lg font-semibold text-white transition hover:text-[#f0d690]">
                    {phoneDisplay}
                  </a>
                  <p className="mt-2 text-sm text-[#bdb5a4]">Tap to call and check availability.</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d4aa55]">Hours</p>
                  <p className="mt-3 text-lg font-semibold text-white">Open 24 hours</p>
                  <p className="mt-2 text-sm text-[#bdb5a4]">Daily support for customer enquiries.</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 sm:col-span-2">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d4aa55]">Address</p>
                  <p className="mt-3 text-lg font-semibold text-white">Sir Charles Quist St & Angola Ave, Accra, Ghana</p>
                  <p className="mt-2 text-sm text-[#bdb5a4]">Easy to find with Google Maps directions.</p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={phoneLink} className={primaryButtonClass}>
                  Call Now
                </a>
                <a href={directionsLink} target="_blank" rel="noreferrer" className={secondaryButtonClass}>
                  Open in Maps
                </a>
              </div>
            </div>

            <div className="section-fade gold-ring rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8" data-reveal>
              <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#d4aa55]">Quick enquiry</p>
                <h3 className="mt-2 font-display text-3xl text-white">Prepare your booking request</h3>
                <p className="mt-3 text-sm leading-7 text-[#bdb5a4]">
                  Fill this out to organize your request. We will prepare a summary for you, then you can call the
                  business directly to confirm the details.
                </p>
              </div>

              <form onSubmit={handleEnquirySubmit} className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm text-[#d8d0be]">
                  Name
                  <input
                    name="name"
                    type="text"
                    placeholder="Your name"
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-[#807768] focus:border-[#d4aa55]/50"
                  />
                </label>

                <label className="block text-sm text-[#d8d0be]">
                  Phone number
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Your phone number"
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-[#807768] focus:border-[#d4aa55]/50"
                  />
                </label>

                <label className="block text-sm text-[#d8d0be] sm:col-span-2">
                  Service needed
                  <select
                    name="service"
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-[#d4aa55]/50"
                  >
                    <option value="Saloon car rental" className="bg-[#111111] text-white">
                      Saloon car rental
                    </option>
                    <option value="4x4 rental" className="bg-[#111111] text-white">
                      4x4 rental
                    </option>
                    <option value="Bus hire" className="bg-[#111111] text-white">
                      Bus hire
                    </option>
                    <option value="General enquiry" className="bg-[#111111] text-white">
                      General enquiry
                    </option>
                  </select>
                </label>

                <label className="block text-sm text-[#d8d0be] sm:col-span-2">
                  Message
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Share your dates, destination, or group size."
                    className="mt-2 w-full rounded-[1.5rem] border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-[#807768] focus:border-[#d4aa55]/50"
                  />
                </label>

                <button type="submit" className={`${primaryButtonClass} sm:col-span-2`}>
                  Prepare Enquiry Summary
                </button>
              </form>

              {formNotice ? (
                <div className="mt-5 rounded-[1.5rem] border border-[#d4aa55]/20 bg-[#d4aa55]/10 px-4 py-4 text-sm leading-7 text-[#f4dfa7]">
                  {formNotice}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-display text-2xl text-white">Oliver Car Rentals</p>
            <p className="mt-2 text-sm text-[#bdb5a4]">Reliable car rental company in Accra, Ghana.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {sectionLinks.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-[#d8d0be] transition hover:border-[#d4aa55]/40 hover:text-[#f0d690]"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <a href={phoneLink} className={primaryButtonClass}>
              Call Now
            </a>
            <a href={directionsLink} target="_blank" rel="noreferrer" className={secondaryButtonClass}>
              Directions
            </a>
          </div>
        </div>
      </footer>

      {/* WhatsApp Chat Widget */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        {/* Chat Popup */}
        {chatOpen ? (
          <div className="mb-2 w-[320px] sm:w-[360px] overflow-hidden rounded-2xl border border-white/10 bg-[#1a2332] shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#128C7E] to-[#075E54] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Chat with us on WhatsApp!</p>
                  <p className="text-xs text-[#d4aa55]">Oliver Car Rentals Team</p>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                aria-label="Close chat"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="px-4 py-4">
              <div className="mb-4 rounded-xl bg-[#2d3a4f] p-4">
                <p className="text-sm text-[#f7f1e3]">
                  Hi! 👋
                </p>
                <p className="mt-2 text-sm leading-6 text-[#c9c2b1]">
                  Type a message here. It will go straight to our phone!
                </p>
                <p className="mt-3 text-sm font-medium text-[#d4aa55]">
                  Oliver Car Rentals Team
                </p>
              </div>

              {/* Input */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Type here"
                  className="flex-1 rounded-full border border-white/10 bg-[#0f1623] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-[#d4aa55]/50"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleChatSend();
                    }
                  }}
                />
                <button
                  onClick={handleChatSend}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#128C7E] to-[#075E54] text-white shadow-lg transition hover:scale-105 hover:shadow-emerald-500/30"
                  aria-label="Send message"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M3.478 2.404a.75.75 0 00-.926.941l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.404z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {/* Floating WhatsApp Button */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white shadow-[0_10px_40px_rgba(37,211,102,0.4)] transition hover:scale-110 hover:shadow-[#25D366]/50"
          aria-label="Open WhatsApp chat"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
          </svg>
        </button>
      </div>
    </div>
  );
}
