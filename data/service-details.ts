export type ServiceDetail = {
  headline: string;
  overview: string[];
  included: string[];
  idealFor: string[];
  faqs: { question: string; answer: string }[];
  referenceUrl?: string;
};

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "residential-house-cleaning": {
    headline: "A cleaner home, on a schedule that suits you",
    overview: [
      "Our house cleaning service covers the regular tasks that keep bedrooms, living areas, kitchens and bathrooms comfortable and hygienic.",
      "Choose a routine clean, one-off refresh or deeper clean. The scope is confirmed before work begins so priorities and property size are reflected clearly.",
    ],
    included: ["Accessible surfaces dusted and wiped", "Bedrooms and living areas vacuumed or mopped", "Kitchen benches, splashbacks, sinks and appliance exteriors cleaned", "Bathrooms, showers, toilets, mirrors and fixtures cleaned", "Skirting boards and high-touch points attended"],
    idealFor: ["Busy households", "Weekly or fortnightly maintenance", "One-off resets", "Pre-visit preparation"],
    faqs: [
      { question: "Can I choose a regular schedule?", answer: "Yes. Regular and one-off options can be discussed when you request a quote." },
      { question: "What extras can be included?", answer: "Oven, balcony, laundry, study or sunroom, deep-clean and additional room tasks may be available as add-ons." },
    ],
    referenceUrl: "https://clean4you.com.au/house-cleaning/",
  },
  "end-of-lease-cleaning": {
    headline: "Detailed cleaning for handover and final inspection",
    overview: ["A top-to-bottom clean for tenants, landlords and property managers preparing for handover.", "The service can be scoped around property size, condition and agent requirements, including appliances and optional carpet or window work."],
    included: ["Bedrooms, living areas, kitchens and bathrooms", "Skirting boards, fixtures and accessible surfaces", "Oven and rangehood where agreed", "Cabinet fronts and high-touch areas", "Floors vacuumed or mopped"],
    idealFor: ["Moving out", "Rental handovers", "Pre-inspection presentation", "Vacant property preparation"],
    faqs: [{ question: "Is bond return guaranteed?", answer: "No responsible cleaner can guarantee a bond outcome. We scope and complete the agreed work and recommend discussing specific agent requirements before booking." }, { question: "Are carpets included?", answer: "Carpet cleaning can be included or quoted separately depending on the property and selected scope." }],
    referenceUrl: "https://clean4you.com.au/end-of-lease-cleaning/",
  },
  "commercial-office-cleaning": {
    headline: "Presentable, hygienic workplaces",
    overview: ["Office cleaning for workstations, shared areas, kitchens and washrooms, arranged as a one-off or recurring service.", "Frequency and timing can be adapted to opening hours, occupancy and the size of the premises."],
    included: ["Workstation and surface cleaning", "Washroom cleaning and sanitising", "Kitchen and breakroom cleaning", "Bins and liner replacement where agreed", "Floor vacuuming and mopping"],
    idealFor: ["Small and large offices", "After-hours cleaning", "Shared workplaces", "Regular contracts"],
    faqs: [{ question: "Can cleaning happen outside business hours?", answer: "Yes, after-hours timing can be considered in the quote." }, { question: "Do you offer ongoing contracts?", answer: "Weekly, fortnightly, monthly and customised schedules can be discussed." }],
  },
  "restaurant-food-area-cleaning": {
    headline: "Cleaning support for dining and food preparation areas",
    overview: ["A practical cleaning service for restaurants, cafes and food service areas, with scope agreed around opening hours and surfaces.", "Specialist equipment, internal commercial kitchen systems and regulatory requirements require site-specific assessment."],
    included: ["Dining and customer area cleaning", "Accessible surface and high-touch cleaning", "Commercial kitchen exterior and floor cleaning", "Grease and spill cleaning within the agreed scope", "Food-service area waste and bin support"],
    idealFor: ["Restaurants and cafes", "Staff kitchens", "Food preparation areas", "Regular cleaning schedules"],
    faqs: [{ question: "Can you clean around trading hours?", answer: "Yes. Service timing should be planned around your operations and agreed before work." }, { question: "Is this a food safety certification?", answer: "No. Cleaning scope and any compliance obligations require separate confirmation." }],
  },
  "professional-window-cleaning": {
    headline: "Clearer glass, inside and out",
    overview: ["Residential and commercial window cleaning for accessible glass and frames, subject to height, access and safety requirements.", "We confirm access constraints and pricing before attending."],
    included: ["Accessible interior and exterior glass", "Frames and sills where included", "Track and surface cleaning where agreed", "Shopfront and commercial glass", "Streak-focused final wipe"],
    idealFor: ["Homes", "Shopfronts", "Office glass", "Moving and inspection preparation"],
    faqs: [{ question: "Do you clean upper-storey windows?", answer: "Only where safe, accessible and appropriate equipment and methods can be used." }, { question: "Are screens included?", answer: "Screen and track work may be included or quoted separately." }],
    referenceUrl: "https://clean4you.com.au/window-cleaning-service/",
  },
  "high-pressure-cleaning": {
    headline: "Restore hard outdoor surfaces",
    overview: ["High pressure cleaning for suitable driveways, patios, paths and exterior surfaces.", "The method is assessed against surface material and condition to avoid damage."],
    included: ["Driveway and concrete cleaning", "Patios and outdoor areas", "Suitable exterior walls", "Moss and surface grime removal", "Pre-work surface assessment"],
    idealFor: ["Driveways", "Patios", "Paths", "Building exteriors"],
    faqs: [{ question: "Can every surface be pressure washed?", answer: "No. Some materials may require lower pressure or alternative methods." }, { question: "Is a call-out minimum applicable?", answer: "A minimum call-out may apply depending on the job and location." }],
  },
  "deep-specialised-cleaning": {
    headline: "Extra attention for heavily used or hard-working spaces",
    overview: ["A detailed cleaning option for seasonal resets, move preparation, post-project work and targeted problem areas.", "Scope, access and condition are confirmed so the visit can be allocated the right time and equipment."],
    included: ["Detailed room and surface cleaning", "Build-up and grime treatment within scope", "Kitchen and bathroom deep-clean options", "Post-construction or move-in scope", "Targeted add-ons"],
    idealFor: ["Spring cleaning", "Post-construction", "Move-ins", "One-off deep cleans"],
    faqs: [{ question: "How is deep cleaning different?", answer: "It allows more time for detailed areas and build-up that routine maintenance may not cover." }, { question: "Can it include appliances?", answer: "Selected appliance and add-on tasks can be quoted based on access and condition." }],
    referenceUrl: "https://clean4you.com.au/deep-cleaning/",
  },
  "carpet-cleaning": {
    headline: "Freshen carpets and lift everyday soil",
    overview: ["Professional carpet cleaning for rooms, hallways and selected commercial areas, with the method chosen for the carpet and condition.", "Stains and fibres are assessed before treatment; results depend on age, type and previous treatments."],
    included: ["Pre-treatment where appropriate", "Deep cleaning or steam treatment", "High-traffic area attention", "Targeted stain treatment", "Deodorising where selected"],
    idealFor: ["Households", "End-of-lease cleans", "Pet or odour concerns", "High-traffic rooms"],
    faqs: [{ question: "Can all stains be removed?", answer: "No. Removal depends on stain type, age and carpet fibre." }, { question: "How soon can carpet be used?", answer: "Drying time varies by method, ventilation and conditions." }],
    referenceUrl: "https://clean4you.com.au/carpet-cleaning/",
  },
  "yard-maintenance": {
    headline: "Neat, usable outdoor spaces",
    overview: ["Lawn mowing and garden maintenance for residential properties, with scope confirmed for size and access.", "Green waste and equipment requirements should be discussed when requesting a quote."],
    included: ["Lawn mowing", "Edge trimming", "Outdoor sweeping and tidy-up", "Leaf and light garden debris removal", "Green waste handling where agreed"],
    idealFor: ["Regular lawn care", "Seasonal tidy-ups", "Rental presentation", "Outdoor areas"],
    faqs: [{ question: "Do you remove garden waste?", answer: "Removal can be included or quoted separately, subject to quantity and access." }, { question: "Do I need to provide equipment?", answer: "This is confirmed at quoting and should not be assumed." }],
    referenceUrl: "https://clean4you.com.au/lawn-mowing-and-gardening/",
  },
  "ndis-cleaning": {
    headline: "Cleaning support shaped around individual needs",
    overview: ["Flexible home cleaning and lawn-care support for NDIS participants, subject to plan arrangements and service eligibility.", "Plans should be discussed with the participant, nominee or support coordinator before booking."],
    included: ["Participant home cleaning tasks", "Kitchen, bathroom and living area support", "Floor and surface maintenance", "Tailored task plans", "Yard support where agreed"],
    idealFor: ["Self-managed participants", "Plan-managed participants", "Supported independent living", "Routine home maintenance"],
    faqs: [{ question: "Can you confirm funding or provider arrangements?", answer: "Funding, plan management and eligibility must be confirmed directly before service." }, { question: "Can tasks be customised?", answer: "Yes. A tailored scope can be discussed around participant needs and approved supports." }],
    referenceUrl: "https://clean4you.com.au/ndis-cleaning-services/",
  },
  "real-estate-pre-sale-cleaning": {
    headline: "A clean, carefully presented property",
    overview: ["Cleaning to prepare properties for photography, inspections or sale, with a scope focused on visible and frequently inspected areas.", "We recommend confirming agent or vendor priorities before attending."],
    included: ["Living and entry-area presentation", "Kitchen and bathroom cleaning", "Accessible surfaces and fixtures", "Floors and skirting boards", "Selected exterior presentation tasks"],
    idealFor: ["Vendor preparation", "Photography", "Open inspections", "Vacant properties"],
    faqs: [{ question: "Is this suitable for occupied homes?", answer: "Yes, scope can be adapted while accounting for belongings and access." }, { question: "Can windows be included?", answer: "Selected window and exterior tasks may be included or quoted separately." }],
    referenceUrl: "https://clean4you.com.au/real-estate-cleaning/",
  },
  "post-construction-cleaning": {
    headline: "Prepare newly finished spaces for use",
    overview: ["Post-construction and renovation cleaning for dust, residue and debris within the agreed scope.", "The property should be sufficiently complete and safe for cleaning before attendance."],
    included: ["Construction dust removal", "Accessible surface and fixture cleaning", "Floor cleaning", "Paint and adhesive residue assessment", "Builder handover presentation"],
    idealFor: ["Renovations", "New builds", "Trade handovers", "Post-project resets"],
    faqs: [{ question: "Do you remove all construction debris?", answer: "Loose debris and cleaning scope can be discussed, but hazardous, large-volume or specialised waste may need separate services." }, { question: "When should cleaning occur?", answer: "After relevant trades are complete and the site is safe for cleaning." }],
    referenceUrl: "https://clean4you.com.au/post-construction-cleaning/",
  },
  "dva-cleaning": {
    headline: "Reliable home support for eligible veterans",
    overview: ["Home cleaning arranged around approved DVA or care requirements, with scope and eligibility confirmed before service.", "Any funding or referral pathway should be established before scheduling."],
    included: ["Routine home cleaning tasks", "Kitchen and bathroom maintenance", "Living area and floor cleaning", "Tailored task planning", "Regular visit options"],
    idealFor: ["Eligible veterans", "Approved home support arrangements", "Regular cleaning", "Tailored care plans"],
    faqs: [{ question: "Can you confirm eligibility?", answer: "Eligibility and approval must be confirmed through the relevant DVA or care arrangement." }, { question: "Can tasks change over time?", answer: "Yes, subject to agreement and the approved scope." }],
    referenceUrl: "https://clean4you.com.au/dva-cleaning/",
  },
  "apartment-cleaning": {
    headline: "Clean apartments with care for compact spaces",
    overview: ["Cleaning for occupied, vacant and rental apartments, with scope adapted to layout and building access.", "Strata, parking and lift arrangements should be disclosed when booking."],
    included: ["Bedrooms and living areas", "Kitchen surfaces and sinks", "Bathroom fixtures and floors", "Floors and accessible surfaces", "Optional add-on tasks"],
    idealFor: ["Apartments", "Rental properties", "Regular maintenance", "One-off resets"],
    faqs: [{ question: "Can you work around building access rules?", answer: "Yes, but access, parking and booking requirements should be provided beforehand." }, { question: "Are balconies included?", answer: "Balcony cleaning may be available as an optional task." }],
    referenceUrl: "https://clean4you.com.au/apartment-cleaning/",
  },
  "rehabilitation-cleaning": {
    headline: "Practical cleaning support during recovery",
    overview: ["Home cleaning for people temporarily unable to manage routine tasks during recovery or rehabilitation.", "Scope and any insurer, rehabilitation or care-plan requirements should be confirmed before work."],
    included: ["Routine room cleaning", "Kitchen and bathroom maintenance", "Floor and surface care", "High-touch cleaning", "Tailored task plans"],
    idealFor: ["Temporary recovery", "Supported discharge", "Reduced mobility periods", "Care-plan cleaning"],
    faqs: [{ question: "Can you work with a care plan?", answer: "Yes, where requirements and authority are provided and confirmed." }, { question: "Is this ongoing support?", answer: "One-off and regular arrangements can be discussed." }],
    referenceUrl: "https://clean4you.com.au/rehab-insurance-cleaning/",
  },
  "deceased-estate-cleaning": {
    headline: "Respectful, practical estate cleaning",
    overview: ["Sensitive cleaning and property clearing support for families and representatives managing a deceased estate.", "Access, authority, waste and personal-property handling should be agreed clearly before attendance."],
    included: ["Property assessment", "Interior cleaning within scope", "Removal support for agreed rubbish", "Surface and floor cleaning", "Final presentation clean"],
    idealFor: ["Family representatives", "Property handover", "Sale preparation", "Vacant estate properties"],
    faqs: [{ question: "Do you handle personal possessions?", answer: "Items should be sorted and authority confirmed; possession handling is scope-specific." }, { question: "Can you work with executors or agents?", answer: "Yes, with clear authority and access arrangements." }],
    referenceUrl: "https://clean4you.com.au/deceased-estate-cleaning/",
  },
  "gutter-cleaning": {
    headline: "Clear leaves and debris from accessible gutters",
    overview: ["Gutter cleaning to remove accessible debris and reduce blockages, subject to roof height, access and safety assessment.", "Downpipes and roof drainage problems may require separate specialist attention."],
    included: ["Accessible gutter debris removal", "Visual blockages check", "Downpipe clearing where agreed", "Light clean-down of accessible areas", "Pre-work safety assessment"],
    idealFor: ["Residential gutters", "Pre-rain season maintenance", "Leaf-heavy properties", "Multi-storey where safely accessible"],
    faqs: [{ question: "Do you work at every height?", answer: "Only where the site and method are safe and appropriate." }, { question: "Do you repair gutters?", answer: "Cleaning scope is separate from gutter repair; defects should be referred to a suitable trade." }],
  },
  "rubbish-removal": {
    headline: "Clear unwanted household and light property waste",
    overview: ["Removal of agreed household, green and light property waste, subject to type, quantity and disposal requirements.", "Hazardous, restricted or specialist waste is not assumed to be included."],
    included: ["Pre-job waste assessment", "Household rubbish removal", "Green waste collection", "Garage and property clean-out scope", "Load and lawful disposal where agreed"],
    idealFor: ["Garage tidy-ups", "Green waste", "Moving preparation", "Property clean-outs"],
    faqs: [{ question: "Can you remove hazardous waste?", answer: "No, unless the item and scope are assessed and suitable specialist disposal is confirmed." }, { question: "Is disposal included?", answer: "Disposal and fees must be confirmed in the quote." }],
  },
  "biohazard-cleaning": {
    headline: "Specialist assessment-led contamination cleaning",
    overview: ["Cleaning and sanitising for contaminated areas that may require specialist controls and assessment.", "The scope must be individually assessed; not every incident or contamination type is suitable for a standard cleaning team."],
    included: ["Initial scope and risk assessment", "Contaminated-area cleaning", "Agreed sanitising process", "Restoration where possible", "Referral where specialist controls are required"],
    idealFor: ["Suitable contaminated areas", "Risk-assessed cleaning", "Property restoration", "Specialist site enquiries"],
    faqs: [{ question: "Can every biohazard job be accepted?", answer: "No. Scope, risk and required qualifications or controls must be assessed." }, { question: "Is this emergency response?", answer: "Availability and emergency response need to be confirmed directly." }],
  },
};

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS[slug];
}
