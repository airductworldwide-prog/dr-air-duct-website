// All business details live here. Edit this file, then run `node build.mjs`.

export const business = {
  name: "D&R Air Duct Cleaning",
  tagline: "Cleaner Air. Fresher Home.",
  phoneDisplay: "(718) 825-9915",
  phoneHref: "+17188259915",
  email: "airductworldwide@gmail.com",
  region: "South Florida",
  counties: "Broward, Palm Beach & Miami-Dade",
  serviceArea: ["Broward County,", "Palm Beach", "& Miami-Dade"], // wherever the site says "Service area" (one line each in the footer)
  hours: "Sun–Thu 9 AM–7 PM · Fri 9 AM–4 PM · Sat closed",
  // Footer. Leave address or since empty to hide them (the service area shows instead of an address).
  hoursTable: [["Sunday – Thursday", "9 AM – 7 PM"], ["Friday", "9 AM – 4 PM"], ["Saturday", "Closed"]],
  address: [], // e.g. ["123 Main Street", "Hollywood, FL 33020"]
  since: "",   // e.g. "2025"
  instagram: "https://www.instagram.com/airductsouthflorida",
  facebook: "https://www.facebook.com/airductsouthflorida",
  // Optional: your license number. Leave "" to hide it. It shows in the footer and on the About page.
  license: "",
  reviewLink: "https://g.page/r/CQANl7YQEXhTEBM/review", // opens the "write a review" box on Google
  // Google rating shown above the estimate form. Update when the rating changes.
  googleRating: "5.0",
  googleProfile: "https://www.google.com/maps?cid=6014576065833798912", // opens our own Google profile (a name search also lists competitors)
};

// Services. Prices are never shown on the site: our technician prices every job in person.
// "photo" is optional. Leave it empty ("") to show the icon instead.
export const services = [
  {
    title: "Free estimate",
    benefit: "Know what your system needs and what it will cost before you spend a dollar, with no pressure to book.",
    body: "Free for everyone. A technician looks at your system, explains what it needs, and gives you the price in person before any work starts.",
    icon: "clipboard",
    photo: "",
  },
  {
    title: "Air duct cleaning",
    benefit: "Less dust blowing back into your rooms, because the buildup in your ducts leaves your home instead of getting stirred around.",
    body: "Our standard cleaning for smaller homes: we break loose dust and debris in the supply and return ducts and pull it out with a HEPA-filtered vacuum.",
    icon: "duct",
    photo: "images/tech-hose.jpg",
  },
  {
    title: "Vent deep cleaning",
    benefit: "Vents that look clean again, with the dust behind each cover removed too, not just wiped off the surface.",
    body: "Each vent is cleaned one by one, inside and out. Apartments and larger homes often have bigger vents, so the technician sizes up the job on site.",
    icon: "grille",
    photo: "images/tech-grille.jpg",
  },
  {
    title: "Dryer vent cleaning",
    benefit: "Clothes that dry faster when lint was slowing things down, and a lower risk of a dryer fire.",
    body: "Lint packed in a dryer vent slows drying and is a fire risk. We clear the full run from the dryer to the outside cap.",
    icon: "flame",
    photo: "",
  },
  {
    title: "HVAC system cleaning",
    benefit: "Your air passes through a clean unit before it reaches your rooms, including the parts you never see.",
    body: "The full unit, inside and out: the blower, the coil, the compartment the blower sits in, and the entire inside of the air handler.",
    icon: "unit",
    photo: "work/cleaning-the-air-handler-closet.jpg",
  },
  {
    title: "Coil cleaning",
    benefit: "An AC that doesn't have to fight through dirt to cool your home, and one common source of musty smells cleaned away.",
    body: "A dirty evaporator coil makes your AC work harder and can hold moisture and odors. We clean it so air moves through freely.",
    icon: "snow",
    photo: "work/air-handler-before.jpg",
  },
  {
    title: "Blower cleaning",
    benefit: "Air that moves more freely to your vents, without a dirty fan spinning dust into it.",
    body: "Buildup on the blower wheel chokes airflow and gets blown through the house. We clean every fin of the wheel and its housing.",
    icon: "fan",
    photo: "work/blower-wheel-before.jpg",
  },
  {
    title: "Sanitizing, deodorizing & mold",
    benefit: "A fresher-smelling system and a straight answer about spots that worry you, so you only pay for treatment you need.",
    body: "We sanitize and deodorize the system, and this is also where we handle mold-related work. The technician recommends what's needed after looking at your system.",
    icon: "spray",
    photo: "",
  },
  {
    title: "HVAC services by Eli",
    benefit: "One local team for cleaning and AC work, with an HVAC specialist with 10+ years of experience looking at your system.",
    body: "AC maintenance, repairs, replacements and UV light installation, handled by our HVAC specialist. Ask about it at your free estimate.",
    icon: "unit",
    photo: "",
  },
];

// "About" section on the home page
export const about = {
  title: "About D&R Air Duct Cleaning",
  paragraphs: [
    "D&R Air Duct Cleaning is a local South Florida company. We clean air ducts, AC coils, blower wheels and dryer vents for homes, condos and businesses across Broward, Palm Beach and Miami-Dade.",
    "Here, the AC runs almost every day of the year, and everything it pulls in ends up in your ducts: dust, pet hair, construction debris and moisture. We clean the whole path the air takes, from the return vent to the air handler to every supply vent in the house.",
  ],
  points: [
    "A licensed HVAC professional on the team",
    "Homes, condos and businesses",
    "Before-and-after photos on every job, so you see what you paid for",
    "Free estimates for everyone, so you know the price before you commit",
  ],
};

// About Us page (about.html)
export const aboutPage = {
  heading: "Meet the people behind D&R",
  lede: "A local, owner-operated air duct cleaning company serving Broward, Palm Beach and Miami-Dade.",
  // Founder letter at the top of the About page
  founder: {
    name: "Daniel Rosenwasser",
    title: "founder",
    letter: [
      "I started D&R with a simple idea: South Florida homeowners deserve a duct cleaning company that shows up on time, shows you what it finds, and gives you a straight price before any work starts.",
      "I moved down from New York to build this business, one home at a time. We're small on purpose, so when you call D&R, you reach me.",
    ],
  },
  storyTitle: "Our story",
  story: [
    "D&R Air Duct Cleaning started with a simple idea: South Florida homeowners deserve a duct cleaning company that shows up on time, explains what it finds, and gives a straight price before any work starts.",
    "Daniel brought the drive to build something local after moving down from New York. Every job is handled from the first phone call to the final walkthrough.",
    "We're small on purpose. When you call D&R, you reach the owner.",
  ],
};

// "Get to know us" section on the home page.
// To add a photo: put it in the /team folder and set photo to its path, e.g. "team/daniel.jpg".
// Portrait (taller than wide) photos look best. Until then, the first letter of the name is shown.
export const team = {
  title: "Get to know us",
  intro: "D&R is owner-operated. When you call, you talk to the person who runs the company, and Eli, our HVAC specialist, oversees the technical work.",
  people: [
    {
      name: "Daniel",
      role: "Founder",
      photo: "team/daniel.jpg",
      photoFocus: "62% 40%", // which part of the photo stays in view: "left/right% top/bottom%"
      bio: [
        "Daniel grew up in New York, and moved to South Florida recently. He's 18, and D&R is the business he's building here, one home at a time.",
        "He's usually the first person you'll talk to. He answers calls and messages, sets up your free estimate, and checks in after the job to make sure everything was done right.",
      ],
      facts: [
        { label: "From", value: "New York" },
        { label: "Now", value: "South Florida" },
        { label: "Talk to him about", value: "Scheduling, estimates, questions" },
      ],
    },
    {
      name: "Eli",
      role: "HVAC specialist",
      photo: "",
      bio: [
        "Eli has more than 10 years of hands-on HVAC experience and oversees D&R's technical work, from duct and coil cleaning to AC maintenance and repairs.",
      ],
      facts: [
        { label: "Experience", value: "10+ years in HVAC" },
        { label: "Talk to him about", value: "Your AC system, repairs, maintenance" },
      ],
    },
  ],
};

// "Join our team" page (careers.html). Edit freely, then run the rebuild.
export const careers = {
  intro: "D&R is growing, and we're looking for reliable people to work with us across Broward, Palm Beach and Miami-Dade. Whether you're experienced or ready to learn, tell us about yourself.",
  roles: [
    {
      title: "Duct cleaning technician / helper",
      type: "Part-time or full-time",
      body: "Work alongside our team on jobs: setting up equipment, protecting the home, cleaning vents and ducts. No experience needed. We'll train the right person.",
    },
    {
      title: "Experienced HVAC or duct cleaning tech",
      type: "Part-time or full-time",
      body: "You already know your way around air handlers, coils and blowers. A license is a plus.",
    },
    {
      title: "Subcontractors",
      type: "Per job",
      body: "Have your own duct cleaning or HVAC business? We send overflow jobs to trusted contractors in our service area.",
    },
  ],
  lookingFor: [
    "Shows up on time and communicates",
    "Respectful inside customers' homes",
    "Reliable transportation",
    "Comfortable in attics and tight spaces",
  ],
};

// Customer reviews, copied from our Google Business page. Add new ones to the top of the list.
// stars: the rating the customer gave on Google (1 to 5).
export const reviews = [
  {
    name: "Ezra Debora",
    headline: "Didn't try to upsell me on anything.",
    context: "Air duct cleaning",
    stars: 5,
    text: "I had my air ducts cleaned yesterday and everything went great. They showed up on time, explained what they were doing, and didn't try to upsell me on anything. The house feels fresher already and they cleaned up before leaving. I'd definitely use them again.",
  },
  {
    name: "Ezra Silber",
    headline: "They showed me how much dust came out of the ducts.",
    context: "Air duct cleaning",
    stars: 5,
    text: "Really happy with the service. The guys were on time, worked fast, and were respectful of my house. They showed me how much dust came out of the ducts and cleaned everything up before they left. My AC already seems to be running better. I'd definitely recommend them.",
  },
  {
    name: "Isaac Masri",
    headline: "You could tell they actually cared about doing it right.",
    context: "Older home, every vent cleaned",
    stars: 5,
    text: "We just moved into an older house and the vents were full of dust. They got here on time, covered everything up, and cleaned every vent without making a mess. You could tell they actually cared about doing it right. Really happy with how everything turned out.",
  },
  {
    name: "Dan",
    headline: "I called and they showed up right away.",
    context: "Asthma, needed help fast",
    stars: 5,
    text: "Was having a ton of trouble breathing properly especially with my asthma. I called and they showed up right away. Great company!",
  },
];

// "Why choose D&R" cards on the home page. Make sure each one matches how you work.
export const whyUs = [
  { icon: "tag", title: "No surprises on the price", body: "You know the price before you commit. Every estimate is free, and our technician gives you the price in person, based on your actual system, before anything starts." },
  { icon: "camera", title: "See exactly what you paid for", body: "You don't have to take our word for it. We photograph inside your system before and after, and every job includes a before & after photo collage you can keep." },
  { icon: "home", title: "No mess left behind", body: "Your home is left as clean as we found it. We cover floors and furniture near the work area and clean up after ourselves, and you can stay home the whole time." },
  { icon: "fan", title: "No dirt left hiding", body: "Cleaning only the vents leaves dust behind them. We clean the supply and return ducts, the blower and the coil, with agitation tools and a HEPA-filtered vacuum that traps the dust instead of blowing it back into your home." },
  { icon: "sun", title: "Fewer headaches on job day", body: "We know South Florida homes. Humidity, salt air, condos with building rules: we work with these all the time and plan around them, so you don't have to." },
  { icon: "chat", title: "Straight answers from a real person", body: "You talk to someone who knows your job. Call, text or fill in the estimate form, and you'll hear back from a real person on our team, not a call center." },
];

export const faqs = [
  {
    q: "How often should ducts be cleaned in South Florida?",
    a: "Most homes do well with a cleaning every 2–3 years. Because AC runs most of the year here, homes with pets, allergies, recent renovation work or visible dust around the vents usually benefit from sooner.",
  },
  {
    q: "How long does a cleaning take?",
    a: "A typical single-system home takes 2–4 hours. Larger homes or homes with more than one AC system can take most of a day. The technician will tell you how long it will take when they give you your estimate.",
  },
  {
    q: "Do I need to leave the house?",
    a: "No. You can stay home. We protect floors and furniture near the work area, and the vacuum keeps dust contained while we work.",
  },
  {
    q: "How much does it cost?",
    a: "Every home is different, so our technician gives you the price in person after looking at your system. It depends on things like the size of your home, how many vents you have, vent size, and what your system needs. The estimate is free, and you'll know the price before any work starts.",
  },
  {
    q: "Will duct cleaning help with mold or musty smells?",
    a: "Humidity is a big source of musty smells in Florida homes. We'll inspect for visible growth during the job and tell you what we find, so you can decide on next steps.",
  },
];

export const cities = [
  {
    slug: "fort-lauderdale",
    name: "Fort Lauderdale",
    county: "Broward County",
    intro:
      "From older homes near Las Olas to newer condos on the beach, Fort Lauderdale AC systems run nearly year-round. That constant airflow pulls dust, pet hair and salt air into your ducts.",
    neighborhoods: ["Las Olas", "Victoria Park", "Coral Ridge", "Rio Vista", "Harbor Beach", "Wilton Manors"],
    faq: {
      q: "Do you work in Fort Lauderdale condo buildings?",
      a: "Yes. We work in condos and high-rises and can coordinate with your building management for access, elevator use and parking.",
    },
  },
  {
    slug: "hollywood",
    name: "Hollywood",
    county: "Broward County",
    intro:
      "Hollywood homes deal with beach humidity on the east side and long AC seasons everywhere else. Clean ducts help your system keep up without blowing dust back into your rooms.",
    neighborhoods: ["Hollywood Beach", "Emerald Hills", "Hollywood Lakes", "Driftwood", "Park East", "Downtown Hollywood"],
    faq: {
      q: "Can you clean ducts in older Hollywood homes?",
      a: "Yes. We clean flex, sheet-metal and duct-board systems, and we'll check the condition of older ductwork while we're there.",
    },
  },
  {
    slug: "boca-raton",
    name: "Boca Raton",
    county: "Palm Beach County",
    intro:
      "Larger Boca Raton homes often have two or more AC systems and long duct runs. We clean every system top to bottom so each zone of your home gets the same clean air.",
    neighborhoods: ["Boca West", "Mizner Park", "Royal Palm Yacht & CC", "Boca Square", "Town Center", "Woodfield"],
    faq: {
      q: "Do you clean homes with more than one AC system?",
      a: "Yes. Tell us how many systems you have in the estimate form. The technician will look at each one and give you the full price before starting.",
    },
  },
  {
    slug: "miami",
    name: "Miami",
    county: "Miami-Dade County",
    intro:
      "In Miami's heat, the AC almost never gets a day off. Whether you're in a Brickell high-rise or a house in Coral Way, a clean system moves air better and spreads less dust.",
    neighborhoods: ["Brickell", "Coral Way", "Coconut Grove", "Edgewater", "Little Havana", "Miami Shores"],
    faq: {
      q: "Do you work in Miami high-rises?",
      a: "Yes. We schedule around building rules, bring equipment sized for condo units, and coordinate with management on anything they need before we start.",
    },
  },
];

// City pages that are NOT in the Locations menu, footer or form city list.
// Each gets its own page in /locations and a link in the home page's "Where we work" section.
// The free-estimate cards (what the technician checks, what they explain, how you get a price)
// are shared in estimateInfo below; everything else is written for each city.
export const estimateInfo = {
  title: "What happens at your free estimate?",
  cards: [
    {
      title: "What the technician checks",
      text: "Your supply and return vents, the return and filter area, and the air handler, including the blower and coil where they can be reached. They look at how much dust and debris has built up and where.",
    },
    {
      title: "What they'll explain",
      text: "What they found, in plain language, and which cleaning your system actually needs. If something doesn't need cleaning, they'll tell you that too.",
    },
    {
      title: "How you get your price",
      text: "Before any work starts, the technician gives you the price in person. You decide whether to go ahead. The estimate itself is free.",
    },
  ],
  button: "Request a free estimate",
};

const cityPage = (o) => ({
  county: "Broward County",
  title: `Air Duct Cleaning in ${o.name}, FL | D&R`,
  description: `Residential air duct cleaning in ${o.name}, FL. Start with a free in-person estimate from D&R Air Duct Cleaning.`,
  heading: `Residential Air Duct Cleaning in ${o.name}`,
  ...o,
});

export const extraCityPages = [
  cityPage({
    slug: "pembroke-pines",
    name: "Pembroke Pines",
    intro:
      "D&R Air Duct Cleaning helps Pembroke Pines homeowners understand what's inside their ducts and what's worth cleaning. Start with a free in-person estimate. Our technician will look at your system, explain what they find in plain language, and give you the price before any work starts.",
    localTitle: "Serving homes across Pembroke Pines",
    localLede: "From the neighborhoods off Pines Boulevard to the communities out west near US-27, we come to your home in Pembroke Pines, including:",
    neighborhoods: ["Pembroke Lakes", "Chapel Trail", "Silver Lakes", "Pembroke Falls", "Grand Palms", "Towngate"],
    estimateLede: "Show the technician any rooms or vents you're concerned about. Then review what they recommend and what it costs before you decide.",
    faq: {
      q: "How much does air duct cleaning cost in Pembroke Pines?",
      a: "It depends on your home and your system, so we don't list prices online. At your free estimate, the technician looks at your system and gives you the price in person, before any work starts.",
    },
  }),
  cityPage({
    slug: "coral-springs",
    name: "Coral Springs",
    intro:
      "Coral Springs homeowners: if you've wondered what's actually inside your air ducts, D&R can show you. We clean residential air ducts and vents, and every job starts with a free in-person estimate, so you see what your system needs and get the price before we do any work.",
    localTitle: "Air duct cleaning for Coral Springs homes",
    localLede: "Whether your home is off University Drive or tucked into a community near Wiles Road, we come to you anywhere in Coral Springs, including:",
    neighborhoods: ["Ramblewood", "Eagle Trace", "Turtle Run", "Maplewood", "Downtown Coral Springs"],
    estimateLede: "Your estimate happens at your home in Coral Springs, with you there. Here's what to expect:",
    faq: {
      q: "Do I need to be home for the free estimate?",
      a: "Yes. The technician needs to see your vents and your air handler, and they'll go over what they find with you in person, along with the price.",
    },
  }),
  cityPage({
    slug: "plantation",
    name: "Plantation",
    intro:
      "Residential air duct cleaning for Plantation homeowners, starting with a free in-person estimate. Our technician looks over your vents and your AC system, tells you what they see, and gives you a straight price before any work begins.",
    localTitle: "Serving homeowners throughout Plantation",
    localLede: "From the larger lots out west to the established neighborhoods east of University Drive, we come to homes all over Plantation, including:",
    neighborhoods: ["Plantation Acres", "Jacaranda", "Plantation Isles", "Midtown Plantation"],
    estimateLede: "No pressure and no surprise charges. At your free estimate in Plantation:",
    faq: {
      q: "What should I do before the technician arrives?",
      a: "Just make sure they can get to the air handler and the vents. Clear anything sitting in front of the indoor unit or blocking a return vent, and point out any rooms or vents you're concerned about.",
    },
  }),
  cityPage({
    slug: "davie",
    name: "Davie",
    intro:
      "Davie homes come in every size, and so do their AC systems. D&R cleans residential air ducts and vents, and we start with a free in-person estimate: the technician checks your system, explains what they find, and gives you the price before any work starts.",
    localTitle: "Air duct cleaning across Davie",
    localLede: "From ranch properties to newer subdivisions, we come to homes throughout Davie, including:",
    neighborhoods: ["Shenandoah", "Pine Island Ridge", "Forest Ridge", "Ivanhoe Estates", "Downtown Davie"],
    estimateLede: "If your home has more than one AC system, the technician looks at each one. At your free estimate in Davie:",
    faq: {
      q: "My home has more than one AC system. Can you clean all of them?",
      a: "Yes. Tell us how many systems you have when you fill out the form. The technician checks each one during the free estimate and prices them before any work starts.",
    },
  }),
  cityPage({
    slug: "pompano-beach",
    name: "Pompano Beach",
    intro:
      "D&R Air Duct Cleaning cleans air ducts and vents for Pompano Beach homeowners. It starts with a free in-person estimate: the technician looks at your system, walks you through what they find, and gives you the price before any work begins.",
    localTitle: "Serving homes all over Pompano Beach",
    localLede: "From homes near the beach to the neighborhoods west of I-95, we come to you anywhere in Pompano Beach, including:",
    neighborhoods: ["Palm Aire", "Cresthaven", "Leisureville", "Pompano Beach Highlands", "Harbor Village"],
    estimateLede: "Want your dryer vent looked at too? Mention it in the form. At your free estimate in Pompano Beach:",
    faq: {
      q: "Can the technician look at my dryer vent at the same visit?",
      a: "Yes. Dryer vent cleaning is one of our services. Mention it when you request your estimate, and the technician can check it and include it in your price.",
    },
  }),
  cityPage({
    slug: "deerfield-beach",
    name: "Deerfield Beach",
    intro:
      "Residential air duct cleaning for Deerfield Beach homeowners. Before any work is done, our technician comes out for a free in-person estimate, looks at your vents and AC system, explains what they find, and gives you the price.",
    localTitle: "Air duct cleaning in Deerfield Beach",
    localLede: "We come to homes throughout Deerfield Beach, including:",
    neighborhoods: ["Century Village", "Deer Creek", "The Cove", "Downtown Deerfield Beach"],
    estimateLede: "You get the facts and the price first, then you decide. At your free estimate in Deerfield Beach:",
    faq: {
      q: "Do I have to decide on the spot?",
      a: "No. The technician explains what they found and gives you the price. Take the time you need to decide. The estimate is free either way.",
    },
  }),
  cityPage({
    slug: "miramar",
    name: "Miramar",
    intro:
      "D&R Air Duct Cleaning cleans air ducts, vents and dryer vents for Miramar homeowners, from our base next door in Hollywood. Every job starts with a free in-person estimate: the technician looks at your system, explains what they find in plain language, and gives you the price before any work starts.",
    localTitle: "Serving homes across Miramar",
    localLede: "From the established neighborhoods east of University Drive to the newer communities out west near I-75, we come to homes throughout Miramar, including:",
    neighborhoods: ["Silver Shores", "Monarch Lakes", "Sunset Lakes", "Riviera Isles", "Vizcaya", "Historic Miramar"],
    estimateLede: "Newer homes can still have construction dust in the ducts. At your free estimate in Miramar:",
    faq: {
      q: "My Miramar home is only a few years old. Do the ducts still need cleaning?",
      a: "Sometimes. Newer homes can have drywall and construction dust left in the ducts. The technician will look and tell you honestly whether cleaning is worth it.",
    },
  }),
  cityPage({
    slug: "hallandale-beach",
    name: "Hallandale Beach",
    intro:
      "Residential air duct and dryer vent cleaning for Hallandale Beach homes and condos. Our technician comes out for a free in-person estimate, looks at your vents and AC system, explains what they see, and gives you a straight price before any work begins.",
    localTitle: "Air duct cleaning in Hallandale Beach",
    localLede: "From condos along the beach to homes west of US-1, we serve all of Hallandale Beach, including:",
    neighborhoods: ["Golden Isles", "Three Islands", "Atlantic Shores", "Downtown Hallandale Beach"],
    estimateLede: "Live in a condo? We can coordinate with your building. At your free estimate in Hallandale Beach:",
    faq: {
      q: "Do you work in Hallandale Beach condo buildings?",
      a: "Yes. We clean ducts and vents in condo units and can coordinate with building management for access, elevators and parking.",
    },
  }),
  cityPage({
    slug: "cooper-city",
    name: "Cooper City",
    intro:
      "Cooper City homeowners: D&R can show you what's inside your air ducts and what's worth cleaning. We clean residential air ducts, vents and dryer vents, and every job starts with a free in-person estimate, so you see what your system needs and get the price before any work starts.",
    localTitle: "Serving homeowners throughout Cooper City",
    localLede: "We come to family homes all over Cooper City, including:",
    neighborhoods: ["Embassy Lakes", "Rock Creek", "Monterra", "Country Glen"],
    estimateLede: "Kids, pets and busy schedules? We keep it simple. At your free estimate in Cooper City:",
    faq: {
      q: "How long does the free estimate take?",
      a: "Usually well under an hour for a typical home. The technician looks at your vents and AC system, explains what they find and gives you the price before you decide.",
    },
  }),
  cityPage({
    slug: "west-palm-beach",
    name: "West Palm Beach",
    county: "Palm Beach County",
    intro:
      "From historic homes near the waterfront to condos downtown and newer communities out west, D&R cleans air ducts, vents and dryer vents for West Palm Beach homeowners. Every job starts with a free in-person estimate: our technician looks at your system, explains what they find and gives you the price before any work starts.",
    localTitle: "Serving homes across West Palm Beach",
    localLede: "We come to houses and condos throughout West Palm Beach, including:",
    neighborhoods: ["El Cid", "Flamingo Park", "Northwood", "Grandview Heights", "Ibis", "Andros Isles"],
    estimateLede: "No pressure and no surprises. At your free estimate in West Palm Beach:",
    faq: {
      q: "Do you clean air ducts in condos and apartments?",
      a: "Yes. We work in condos and apartments as well as houses. If your building has rules about service visits or parking, tell us when you book and we'll plan around them.",
    },
  }),
  cityPage({
    slug: "boynton-beach",
    name: "Boynton Beach",
    county: "Palm Beach County",
    intro:
      "Boynton Beach homeowners: D&R can show you what's inside your air ducts and what's worth cleaning. We clean residential air ducts, vents and dryer vents, starting with a free in-person estimate, so you know what your system needs and the price before any work starts.",
    localTitle: "Air duct cleaning in Boynton Beach",
    localLede: "We come to homes and communities throughout Boynton Beach, including:",
    neighborhoods: ["Hunters Run", "Quail Ridge", "Leisureville", "Seacrest", "Downtown Boynton Beach"],
    estimateLede: "You get the facts and the price first, then you decide. At your free estimate in Boynton Beach:",
    faq: {
      q: "Can you work in a gated community?",
      a: "Yes. When you book, give us the gate or guard details and the best way in, and we'll arrive ready. You can stay home the whole time.",
    },
  }),
];

// One photo per city page, shown in the "Serving ..." section with a credit line.
// All are from Wikimedia Commons under licenses that allow commercial use with credit.
// To use your own photo instead: put it in images/cities/ with the same file name and set credit to null.
const L = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY 2.5": "https://creativecommons.org/licenses/by/2.5/",
};
const photo = (slug, alt, caption, author, license, file) => ({
  src: `images/cities/${slug}.jpg`, alt, caption,
  credit: { author, license, licenseUrl: L[license], source: `https://commons.wikimedia.org/wiki/File:${file}` },
});
export const cityPhotos = {
  "fort-lauderdale": photo("fort-lauderdale", "Downtown Fort Lauderdale skyline", "Downtown Fort Lauderdale", "KeanoManu", "CC BY-SA 4.0", "Skyline_of_Fort_Lauderdale,_Nov-15.jpg"),
  hollywood: photo("hollywood", "View over Hollywood toward Hollywood Beach and the ocean", "Looking out over Hollywood Beach", "Ven-Lib", "CC BY-SA 4.0", "HollywoodBM.jpg"),
  "boca-raton": photo("boca-raton", "Aerial view of Boca Raton", "Boca Raton from above", "Quintin Soloviev", "CC BY 4.0", "Boca_Raton,_Florida.jpg"),
  miami: photo("miami", "Miami skyline at sunrise seen from the water", "The Miami skyline at sunrise", "Euthman", "CC BY 4.0", "Miami_Skyline_at_Sunrise_9_Apr_2025_from_arriving_cruise_ship.jpg"),
  "pembroke-pines": photo("pembroke-pines", "Lake, palm trees and homes in Pembroke Falls, Pembroke Pines", "Pembroke Falls, Pembroke Pines", "LittleT889", "CC BY-SA 4.0", "Pembroke_Pines,_Florida.jpg"),
  "coral-springs": photo("coral-springs", "The Welcome to Coral Springs covered bridge", "The Coral Springs covered bridge", "Legionarius at English Wikipedia", "CC BY 2.5", "Coral_Springs_Covered_Bridge.JPG"),
  plantation: photo("plantation", "Aerial view of Plantation neighborhoods", "Plantation from above", "Yanjipy", "CC BY-SA 4.0", "PlantationEastbound.jpg"),
  davie: photo("davie", "Davie Town Hall surrounded by oak trees", "Davie Town Hall", "Tamanoeconomico", "CC BY-SA 4.0", "Town_Hall_(Davie,_Florida).jpg"),
  "pompano-beach": photo("pompano-beach", "Aerial view of Pompano Beach and the coastline", "Pompano Beach from above", "Quintin Soloviev", "CC BY 4.0", "Pompano_Beach,_Florida.jpg"),
  "deerfield-beach": photo("deerfield-beach", "Palm trees lining the street along Deerfield Beach", "Palm trees along Deerfield Beach", "Don Ramey Logan", "CC BY-SA 3.0", "Palm_Trees_Line_Deerfield_Beach_Photo_Don_Ramey_Logan.jpg"),
};


/* Google Analytics 4: the Measurement ID (starts with "G-") of the existing D&R property.
   Leave "" and no Analytics code is added to the site. The tag is added once, in every page's <head>. */
export const analytics = {
  measurementId: "G-DMGXJ453HM",
  // Google Ads (account 728-779-8254): tag ID and conversion labels from Goals > Conversions.
  // A conversion is sent only when the label is filled in.
  googleAdsId: "AW-18633663502",
  adsLeadLabel: "gHsgCLvA78sdEI7InLVF", // "Submit lead form": sent when the estimate form is saved
  adsCallLabel: "vB6DCLWhj9QdEI7InLVF", // "Phone call lead" (Click to call): sent when someone taps a call link
};

// Services page (services.html), written for homeowners who don't know what their home needs.
// Each "details" entry adds plain-language copy to the service with the same title in `services` above.
export const servicesGuide = {
  hero: {
    title: "Not sure what your home needs? Start here.",
    lede: "You don't need to know any AC words. Find what you're noticing below, and we'll show you which service usually fixes it. If you're still not sure, the free estimate is how we find out.",
  },
  symptoms: [
    { sign: "Dust comes back right after you clean", photo: "images/collage/dirty-supply-duct.jpg", why: "Your AC moves the air in your home through the ducts many times a day. If the ducts are dusty, that dust gets blown back into your rooms.", fix: ["Air duct cleaning", "Vent deep cleaning"] },
    { sign: "A musty or stale smell when the AC turns on", photo: "images/collage/dirty-air-handler.jpg", why: "The part of the AC that cools the air is always wet. In Florida humidity, dust and moisture there can hold smells.", fix: ["Coil cleaning", "Sanitizing, deodorizing & mold"] },
    { sign: "Dark dust or spots on or around a vent", photo: "images/collage/dirty-ceiling-vent.jpg", why: "It can be dust buildup, or something that needs a closer look. The technician checks it and tells you what it is.", fix: ["Vent deep cleaning", "Sanitizing, deodorizing & mold"] },
    { sign: "Some rooms get weak air", photo: "images/collage/dirty-blower-wheel.jpg", why: "Buildup on the AC's fan or inside the ducts can slow the air down. If cleaning won't fix it, the technician will tell you.", fix: ["Blower cleaning", "Air duct cleaning"] },
    { sign: "Clothes need more than one cycle to dry", photo: "images/collage/dirty-dryer-lint.jpg", why: "Lint can pack the pipe that carries hot air from your dryer outside. The dryer works harder, and packed lint is a fire risk.", fix: ["Dryer vent cleaning"] },
    { sign: "You just moved in, renovated or have pets", photo: "images/collage/dirty-duct-debris.jpg", why: "Construction dust, pet hair and the last owner's dust all end up inside the ducts and the AC unit.", fix: ["Air duct cleaning", "HVAC system cleaning"] },
    { sign: "The AC runs a lot but the house doesn't feel as cool", photo: "images/cards/uv-light.jpg", why: "A dirty coil makes your AC work harder to cool the air. It can also be a repair issue, and the technician will tell you which.", fix: ["Coil cleaning", "HVAC system cleaning"] },
    { sign: "None of these. I just want it checked.", photo: "images/collage/work-ceiling-vent.jpg", why: "That's fine. Many people call because it's been years, or they've never had it done. We'll look and tell you honestly.", fix: ["Free estimate"] },
  ],
  path: [
    { name: "Return vent", photo: "images/collage/work-ceiling-grille.jpg", text: "The big vent that pulls air in from your home. The air filter is usually here." },
    { name: "Air handler", photo: "images/collage/work-air-handler.jpg", text: "The AC unit inside your home, usually in a closet, the garage or the attic." },
    { name: "Blower", photo: "images/collage/dirty-blower-wheel.jpg", text: "The fan inside the air handler that pushes the air through the house." },
    { name: "Coil", photo: "images/collage/dirty-air-handler.jpg", text: "The cold metal part that cools the air. It's always wet, so dust sticks to it." },
    { name: "Ducts and vents", photo: "images/collage/dirty-supply-vent.jpg", text: "The tubes and vent covers that carry the cool air to every room." },
  ],
  details: {
    "Free estimate": { id: "free-estimate", plain: "A technician comes to your home, looks at your system and tells you what it needs, for free.", signs: ["You're not sure what's wrong", "It's been years, or never", "You want a price before deciding"] },
    "Air duct cleaning": { id: "air-duct-cleaning", plain: "Cleaning the inside of the tubes (ducts) that carry air from your AC to every room.", signs: ["Dust comes back quickly after cleaning", "It's been 2–3 years or more", "Pets, allergies or recent renovation work"], photo: "work/supply-duct-before.jpg", photoAlt: "Dust and debris inside a supply duct before cleaning" },
    "Vent deep cleaning": { id: "vent-deep-cleaning", plain: "Cleaning each vent cover on your ceilings and walls, and the opening behind it.", signs: ["Dark dust on or around the vents", "Vent covers you can't get clean by wiping"], photo: "images/tech-grille.jpg", photoAlt: "A D&R technician cleaning a vent cover" },
    "Dryer vent cleaning": { id: "dryer-vent-cleaning", plain: "Clearing lint out of the pipe that carries hot air from your dryer to the outside. It's separate from your AC.", signs: ["Clothes take more than one cycle to dry", "The dryer or laundry room gets very hot", "Lint around the outside vent flap"], photo: "images/service-dryer-vent.jpg", photoAlt: "The outside cap of a dryer vent on a stucco wall", photoCredit: "Example photo: Leo Tang / Unsplash" },
    "HVAC system cleaning": { id: "hvac-system-cleaning", plain: "Cleaning the AC unit itself: the box in your closet, garage or attic that cools and blows the air.", signs: ["The unit has never been cleaned", "You see dirt when you open the AC closet", "A musty smell near the unit"], photo: "work/cleaning-the-air-handler-closet.jpg", photoAlt: "Cleaning an air handler inside its closet" },
    "Coil cleaning": { id: "coil-cleaning", plain: "Cleaning the cold, wet metal part inside the AC that cools the air.", signs: ["A musty smell when the AC starts", "The AC runs long to cool the house"], photo: "work/air-handler-before.jpg", photoAlt: "Inside an air handler before cleaning" },
    "Blower cleaning": { id: "blower-cleaning", plain: "Cleaning the fan inside your AC that pushes air through the house.", signs: ["Weak air from the vents", "A puff of dust when the AC turns on"], photo: "work/blower-wheel-before.jpg", photoAlt: "Buildup on a blower wheel before cleaning" },
    "HVAC services by Eli": { id: "hvac-services", plain: "AC maintenance, repairs, replacements and UV light installation, handled by our HVAC specialist, Eli.", signs: ["Your AC isn't cooling like it used to", "It's time for routine AC maintenance", "You're thinking about replacing an older system"] },
    "Sanitizing, deodorizing & mold": { id: "sanitizing-deodorizing-mold", plain: "Treating the system so it smells fresh, and handling mold-related work.", signs: ["Smells that stay after cleaning", "Spots on or around vents"], photo: "images/service-mold.jpg", photoAlt: "Dark mold spots on a white wall", photoCredit: "Example photo: Hydra 4x / Unsplash" },
  },
  hepa: "We use a HEPA-filtered vacuum: a vacuum with a very fine filter that traps the dust instead of blowing it back into your home.",
};
