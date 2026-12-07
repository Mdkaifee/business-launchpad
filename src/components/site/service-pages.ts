import type { ServiceVertical } from './data';

export const SERVICE_LINKS = [
  { id: 'trading', to: '/services/trading', label: 'Trading' },
  { id: 'contracting', to: '/services/contracting', label: 'Contracting' },
  { id: 'hvac', to: '/services/hvac', label: 'HVAC' },
  { id: 'it', to: '/services/it', label: 'IT & AI Services' },
] as const;

export const SERVICE_PAGE_CONTENT: Record<ServiceVertical, {
  title: string; intro: string; overview: string; outcome: string;
  prepare: string[]; steps: { title: string; text: string }[];
  questions: { question: string; answer: string }[];
}> = {
  trading: {
    title: 'Trading & supply',
    intro: 'The right products. A clearer path from supplier to your business.',
    overview: 'From everyday business supplies to project-specific equipment, our trading services connect sourcing, procurement and delivery. Tell us what you need, where it is going and when it is required; we can discuss a supply approach that fits your project.',
    outcome: 'A defined product specification, agreed quantities and a coordinated delivery plan.',
    prepare: ['Product names, specifications or reference photographs', 'Required quantities and preferred brands', 'Delivery city and target date', 'Any inspection, packaging or documentation requirements'],
    steps: [
      { title: 'Define the requirement', text: 'Confirm specifications, quantities, destination and delivery priorities.' },
      { title: 'Review sourcing options', text: 'Discuss supplier options, availability and the scope of procurement support.' },
      { title: 'Agree the supply plan', text: 'Set out pricing, documentation, delivery responsibilities and any required checks.' },
      { title: 'Coordinate delivery', text: 'Follow the agreed order through dispatch, receipt and any follow-up requirements.' },
    ],
    questions: [
      { question: 'Can I enquire without a final product list?', answer: 'Yes. Send a preliminary list or reference photographs. We can discuss the missing specifications before preparing a proposal.' },
      { question: 'Can sourcing and delivery be part of the same enquiry?', answer: 'Yes. Include the destination and required date so procurement and distribution can be considered together. Availability and delivery terms are confirmed in the quotation.' },
    ],
  },
  contracting: {
    title: 'Contracting & construction',
    intro: 'From the first drawing to a space ready for business.',
    overview: 'Our contracting services bring together construction, site coordination, project support and facilities care. Whether you are planning a commercial fit-out, a new build or improvements to an existing property, the starting point is a clear scope and a practical delivery plan.',
    outcome: 'A coordinated scope of work, project milestones and a clear handover approach.',
    prepare: ['Site location and the type of property', 'Drawings, measurements or photographs of the space', 'Required works and current site condition', 'Target schedule, access restrictions and budget expectations'],
    steps: [
      { title: 'Understand the site', text: 'Review the brief, available drawings and site conditions; discuss a visit where needed.' },
      { title: 'Set the scope', text: 'Identify the works, materials, coordination needs and exclusions before quoting.' },
      { title: 'Coordinate the works', text: 'Organise agreed activities and keep project requirements visible through delivery.' },
      { title: 'Review and hand over', text: 'Check completed work against the agreed scope and discuss any ongoing maintenance.' },
    ],
    questions: [
      { question: 'Can you discuss improvements to an existing property?', answer: 'Yes. Share photographs and a description of the proposed changes so the team can review the required works and site constraints.' },
      { question: 'Can building works include air-conditioning?', answer: 'Yes. Contracting and HVAC requirements can be discussed together so the quotation reflects the full project rather than separate, disconnected briefs.' },
    ],
  },
  hvac: {
    title: 'Air-conditioning & HVAC',
    intro: 'Comfort starts with the right system—and the right care.',
    overview: 'We handle all types of air-conditioning work: new installations, servicing, fault diagnosis, repairs and preventive HVAC maintenance. Our department supports new and existing systems in homes, commercial premises and industrial properties.',
    outcome: 'A cooling solution or maintenance scope tailored to your system and property.',
    prepare: ['Property location and the rooms or areas affected', 'AC type, brand and model if known', 'A description of the fault or installation requirement', 'Photographs of the unit and your preferred visit time'],
    steps: [
      { title: 'Describe your system', text: 'Tell us whether you need a new installation, a repair or regular servicing.' },
      { title: 'Assess the requirement', text: 'Review system details and discuss the inspection or installation work required.' },
      { title: 'Install or service', text: 'Carry out the agreed installation, diagnosis, repair or maintenance scope.' },
      { title: 'Check and advise', text: 'Review operation and discuss suitable care for your air-conditioning system.' },
    ],
    questions: [
      { question: 'Do you work on new and existing AC systems?', answer: 'Yes. Our HVAC department covers all AC system types, including new installations, repairs, servicing and preventive maintenance.' },
      { question: 'Who can I contact about my air-conditioning?', answer: 'Eng. Aqeel ur rehman is part of our HVAC / Air-conditioning Department. Email aqile@abdullah.com or use the enquiry option on this page.' },
    ],
  },
  it: {
    title: 'IT & AI services',
    intro: 'Digital experiences that work as hard as your business.',
    overview: 'We build websites, mobile apps, ERP platforms and custom software around real business needs. From a customer-facing experience to an internal workflow, we start with the people who will use it and the tasks it needs to support.',
    outcome: 'An agreed digital scope, user journeys and a delivery plan for your business.',
    prepare: ['The business problem and intended users', 'Required features and examples you like', 'Existing tools, data or integrations to consider', 'Preferred launch date and budget expectations'],
    steps: [
      { title: 'Map the business need', text: 'Understand users, existing processes and the outcome the new system should deliver.' },
      { title: 'Design the experience', text: 'Agree the structure, user journeys and priority features before development.' },
      { title: 'Build and review', text: 'Develop the agreed solution and review the key workflows with your team.' },
      { title: 'Launch and support', text: 'Plan testing, handover and any ongoing updates or support requirements.' },
    ],
    questions: [
      { question: 'Can you build a system around our existing workflow?', answer: 'Yes. Describe how your team currently works and which tools you use. We can discuss a custom application, business automation or integration approach.' },
      { question: 'Is there a digital product I can explore?', answer: 'Our live QR menu demo shows a hospitality experience for guests and an administration workspace for managing menus. The link below opens the demonstration.' },
    ],
  },
};

export const SERVICE_SCOPE_COPY: Record<string, string> = {
  'General Trading': 'Source business supplies, industrial materials and equipment around agreed specifications and quantities.',
  'Import & Export': 'Discuss cross-border supply, shipping documentation and freight coordination for your order.',
  'Product Sourcing': 'Compare product options, supplier availability and technical requirements before procurement.',
  'Supply & Distribution': 'Coordinate stock requirements, dispatch and delivery destinations for business and project supplies.',
  'General Contracting': 'Bring the agreed site works and contractor coordination into one practical project scope.',
  'Construction Services': 'Discuss new construction, structural works, commercial improvements and interior fit-outs.',
  'Project Support': 'Support project planning, technical coordination, site requirements and material procurement.',
  'Maintenance Services': 'Plan property upkeep, repair requirements and facilities maintenance for existing buildings.',
  'AC Installation & HVAC Maintenance': 'All AC system types: new installation, fault diagnosis, repairs, servicing and preventive maintenance.',
  'Website Development': 'Create business websites and web platforms with clear content and customer-focused journeys.',
  'Mobile App Development': 'Build mobile experiences for customers and teams, from bookings to daily business tasks.',
  'UI/UX Design': 'Shape intuitive screens and user journeys with wireframes and interactive design reviews.',
  'Artificial Intelligence (AI)': 'Discuss practical AI use cases such as document handling, information retrieval and workflow assistance.',
  'Custom Software Development': 'Develop business systems, ERP tools and tailored applications around your processes.',
  'Business Automation': 'Connect routine tasks and existing tools to reduce repetitive work and improve information flow.',
};
