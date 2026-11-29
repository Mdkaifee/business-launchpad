import hvacInstallation from "@/assets/hvac-installation.jpg";
import hvacMaintenance from "@/assets/hvac-maintenance.jpg";
import tradingInspection from "@/assets/trading-supply-inspection.jpg";
import contractingPlanning from "@/assets/contracting-site-planning.jpg";
import digitalSolutions from "@/assets/digital-business-solutions.jpg";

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