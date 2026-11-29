import hvacInstallation from "@/assets/hvac-installation.jpg";
import hvacMaintenance from "@/assets/hvac-maintenance.jpg";
import tradingInspection from "@/assets/trading-supply-inspection.jpg";
import contractingPlanning from "@/assets/contracting-site-planning.jpg";
import digitalSolutions from "@/assets/digital-business-solutions.jpg";
import hvacDiagnosis from "@/assets/hvac-repair-diagnosis.jpg";
import hvacDuctwork from "@/assets/hvac-commercial-ductwork.jpg";
import productSourcing from "@/assets/trading-product-sourcing.jpg";
import mobileDevelopment from "@/assets/mobile-app-development.jpg";
import type { ServiceVertical } from "./data";

const SOURCING_IMAGE = { image: productSourcing, alt: "Service illustration: specialist inspecting industrial fittings and electrical supplies" };
const PLANNING_IMAGE = { image: contractingPlanning, alt: "Service illustration: site engineers reviewing construction plans" };
const SUPPLY_IMAGE = { image: tradingInspection, alt: "Service illustration: warehouse specialist checking supplies before distribution" };
const SOFTWARE_IMAGE = { image: digitalSolutions, alt: "Service illustration: business dashboard on a laptop beside a mobile restaurant menu" };
const MOBILE_IMAGE = { image: mobileDevelopment, alt: "Service illustration: designer reviewing mobile app screens on a phone and monitor" };
const MAINTENANCE_IMAGE = { image: hvacMaintenance, alt: "Service illustration: technician checking an outdoor air-conditioning condenser" };

const SERVICE_IMAGES: Record<ServiceVertical, { image: string; alt: string }> = {
  trading: SOURCING_IMAGE,
  contracting: PLANNING_IMAGE,
  hvac: { image: hvacInstallation, alt: "Service illustration: technician installing a wall-mounted air-conditioning unit" },
  it: SOFTWARE_IMAGE,
};

export function getServiceIllustration(vertical: ServiceVertical, name: string) {
  if (name === "Import & Export") return { image: "/images/service-trading.jpg", alt: "Cargo transport illustrating import and export logistics" };
  if (name === "Supply & Distribution") return SUPPLY_IMAGE;
  if (name === "Maintenance Services") return MAINTENANCE_IMAGE;
  if (name === "Construction Services") return { image: "/images/service-contracting.jpg", alt: "Commercial construction illustrating structural building work" };
  if (name === "Mobile App Development" || name === "UI/UX Design") return MOBILE_IMAGE;
  return SERVICE_IMAGES[vertical];
}

export const PROCESS_IMAGE_STORIES = [
  { ...PLANNING_IMAGE, number: "01", title: "Listen", description: "We meet you, understand the goal, budget and timeline, and visit the site if needed." },
  { ...MOBILE_IMAGE, number: "02", title: "Plan", description: "You receive a clear scope, schedule and written quotation before any work begins." },
  { ...SUPPLY_IMAGE, number: "03", title: "Deliver", description: "Our team sources, builds or develops, with regular progress updates along the way." },
  { ...MAINTENANCE_IMAGE, number: "04", title: "Support", description: "After handover we stay available for maintenance, re-orders and future phases." },
];

export const PARTNER_IMAGES = [PLANNING_IMAGE, SUPPLY_IMAGE, { image: hvacDuctwork, alt: "Service illustration: technician inspecting commercial ventilation ductwork" }, SOFTWARE_IMAGE];

export const HVAC_IMAGE_STORIES = [
  {
    image: hvacInstallation,
    title: "New AC installation",
    caption: "New systems fitted and commissioned for comfortable indoor cooling.",
    alt: "Service illustration: technician on a stepladder installing a white wall-mounted split AC unit in a bright commercial room",
  },
  {
    image: hvacMaintenance,
    title: "Preventive HVAC maintenance",
    caption: "Routine servicing and fault checks to keep existing AC systems running reliably.",
    alt: "Service illustration: technician checking refrigerant pressure with manifold gauges beside rooftop outdoor AC condenser units",
  },
  {
    image: hvacDiagnosis,
    title: "AC repairs & fault diagnosis",
    caption: "Identify cooling and electrical faults before carrying out the right repair.",
    alt: "Service illustration: technician using a multimeter to inspect an opened wall-mounted AC unit with filters and electrical components visible",
  },
  {
    image: hvacDuctwork,
    title: "Commercial cooling & ventilation",
    caption: "Installation and care for ducted cooling systems in commercial properties.",
    alt: "Service illustration: technician on a guarded work platform inspecting silver ventilation ducts and ceiling outlets in a commercial office",
  },
];

export const BUSINESS_DETAIL_IMAGES = [
  {
    image: productSourcing,
    title: "The right supplies for the job",
    caption: "Sourcing industrial fittings, equipment and electrical supplies to match your requirements.",
    alt: "Service illustration: procurement specialist comparing metal pipe fittings beside valves, electrical components and a digital checklist",
  },
  {
    image: mobileDevelopment,
    title: "Mobile experiences built around you",
    caption: "Custom app design and development for customer bookings and everyday business workflows.",
    alt: "Service illustration: designer comparing a booking app on a smartphone with matching mobile screen designs on a desktop monitor",
  },
];

export const BUSINESS_IMAGE_STORIES = [
  {
    vertical: "trading" as const,
    image: tradingInspection,
    title: "Source. Supply. Deliver.",
    category: "Trading & distribution",
    caption: "From finding the right supplier to coordinating stock and delivery for your business.",
    alt: "Service illustration: procurement specialist checking boxed industrial supplies with a tablet while a warehouse worker moves a pallet",
    examples: ["Industrial materials & equipment", "Supplier sourcing & procurement", "Import, export & distribution"],
  },
  {
    vertical: "contracting" as const,
    image: contractingPlanning,
    title: "From plans to places.",
    category: "Construction & contracting",
    caption: "Practical support for commercial construction, site coordination and property maintenance.",
    alt: "Service illustration: two engineers in white hard hats reviewing architectural drawings at a commercial construction site",
    examples: ["Commercial builds & fit-outs", "Site planning & project support", "Facilities maintenance"],
  },
  {
    vertical: "it" as const,
    image: digitalSolutions,
    title: "Your business, connected.",
    category: "IT & AI services",
    caption: "Websites, mobile apps and business systems that connect your team with customers.",
    alt: "Service illustration: laptop displaying business dashboard charts beside a smartphone showing a digital restaurant menu",
    examples: ["Websites & mobile applications", "ERP & custom business software", "QR menus, AI & automation"],
  },
];