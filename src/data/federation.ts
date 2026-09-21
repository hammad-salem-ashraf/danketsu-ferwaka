// Demonstration data for the Rwanda Karate Federation platform.
// All people, clubs and results below are fictional samples for demo purposes.

export const provinces = [
  "Kigali City",
  "Northern Province",
  "Southern Province",
  "Eastern Province",
  "Western Province",
] as const;

export type Province = (typeof provinces)[number];

export const stats = [
  { value: 500, suffix: "+", label: "Registered athletes" },
  { value: 50, suffix: "+", label: "Affiliated clubs" },
  { value: 30, suffix: "+", label: "Certified coaches" },
  { value: 20, suffix: "+", label: "Annual events" },
];

export const disciplines = [
  {
    slug: "kumite",
    name: "Kumite",
    summary: "Competitive sparring judged on controlled scoring techniques.",
    rules: "Three-minute bouts (seniors), points for yuko, waza-ari and ippon.",
    categories: "Cadet, Junior, U21, Senior — by weight",
  },
  {
    slug: "kata",
    name: "Kata",
    summary: "Solo or team performance of formal technique sequences.",
    rules: "Scored on technical and athletic performance by a judging panel.",
    categories: "Individual and team, all age groups",
  },
  {
    slug: "childrens-karate",
    name: "Children's Karate",
    summary: "Safe, play-based introduction to karate fundamentals.",
    rules: "Non-contact drills and modified kata competition.",
    categories: "Under 8, Under 10, Under 12",
  },
  {
    slug: "cadet-karate",
    name: "Cadet Karate",
    summary: "Competitive pathway for athletes aged 14 to 15.",
    rules: "Protective equipment mandatory, limited contact to the head.",
    categories: "Cadet male and female weight classes",
  },
  {
    slug: "junior-karate",
    name: "Junior Karate",
    summary: "Development stage for athletes aged 16 to 17.",
    rules: "Full cadet ruleset with extended bout duration.",
    categories: "Junior male and female weight classes",
  },
  {
    slug: "senior-karate",
    name: "Senior Karate",
    summary: "Elite level feeding the national team programme.",
    rules: "World Karate Federation senior competition rules.",
    categories: "Senior male and female weight classes",
  },
  {
    slug: "para-karate",
    name: "Para Karate",
    summary: "Kata competition for athletes with impairments.",
    rules: "Classified divisions with adapted judging criteria.",
    categories: "Visual, intellectual and wheelchair divisions",
  },
  {
    slug: "traditional-karate",
    name: "Traditional Karate",
    summary: "Classical styles preserving the martial roots of karate.",
    rules: "Style-specific kata standards and etiquette.",
    categories: "Shotokan, Goju-Ryu, Shito-Ryu, Wado-Ryu",
  },
];

export type Club = {
  slug: string;
  name: string;
  province: Province;
  district: string;
  city: string;
  headCoach: string;
  email: string;
  phone: string;
  athletes: number;
  founded: number;
  schedule: string;
  description: string;
};

export const clubs: Club[] = [
  {
    slug: "kigali-shotokan",
    name: "Kigali Shotokan Dojo",
    province: "Kigali City",
    district: "Gasabo",
    city: "Kigali",
    headCoach: "Jean Bosco Habimana",
    email: "info@kigalishotokan.example.rw",
    phone: "+250 788 000 101",
    athletes: 86,
    founded: 2004,
    schedule: "Mon / Wed / Fri, 17:00 - 19:30",
    description:
      "One of the largest dojos in the capital, with strong cadet and junior kumite squads.",
  },
  {
    slug: "amahoro-karate",
    name: "Amahoro Karate Club",
    province: "Kigali City",
    district: "Kicukiro",
    city: "Kigali",
    headCoach: "Claudine Uwase",
    email: "contact@amahorokarate.example.rw",
    phone: "+250 788 000 102",
    athletes: 64,
    founded: 2011,
    schedule: "Tue / Thu / Sat, 16:00 - 18:00",
    description:
      "Community club focused on youth participation and female athlete development.",
  },
  {
    slug: "nyarugenge-budokan",
    name: "Nyarugenge Budokan",
    province: "Kigali City",
    district: "Nyarugenge",
    city: "Kigali",
    headCoach: "Eric Mugisha",
    email: "budokan@example.rw",
    phone: "+250 788 000 103",
    athletes: 52,
    founded: 2008,
    schedule: "Mon - Thu, 18:00 - 20:00",
    description: "Traditional Goju-Ryu dojo with a long record of national kata medals.",
  },
  {
    slug: "musanze-karate",
    name: "Musanze Karate Academy",
    province: "Northern Province",
    district: "Musanze",
    city: "Musanze",
    headCoach: "Alphonse Nsengimana",
    email: "academy@musanzekarate.example.rw",
    phone: "+250 788 000 104",
    athletes: 48,
    founded: 2014,
    schedule: "Wed / Fri / Sun, 15:00 - 17:30",
    description: "Regional centre serving schools across the northern districts.",
  },
  {
    slug: "huye-dojo",
    name: "Huye University Dojo",
    province: "Southern Province",
    district: "Huye",
    city: "Huye",
    headCoach: "Patrick Niyonzima",
    email: "dojo@huye.example.rw",
    phone: "+250 788 000 105",
    athletes: 41,
    founded: 2009,
    schedule: "Tue / Thu, 17:30 - 20:00",
    description: "University-based club combining student and community membership.",
  },
  {
    slug: "rubavu-seibukan",
    name: "Rubavu Seibukan",
    province: "Western Province",
    district: "Rubavu",
    city: "Gisenyi",
    headCoach: "Solange Ingabire",
    email: "seibukan@example.rw",
    phone: "+250 788 000 106",
    athletes: 37,
    founded: 2016,
    schedule: "Mon / Wed / Sat, 16:30 - 18:30",
    description: "Lakeside dojo known for developing cadet kumite talent.",
  },
  {
    slug: "rwamagana-kai",
    name: "Rwamagana Karate Kai",
    province: "Eastern Province",
    district: "Rwamagana",
    city: "Rwamagana",
    headCoach: "Daniel Rukundo",
    email: "kai@example.rw",
    phone: "+250 788 000 107",
    athletes: 33,
    founded: 2018,
    schedule: "Tue / Fri, 17:00 - 19:00",
    description: "Growing eastern club with an active school outreach programme.",
  },
  {
    slug: "nyamagabe-dojo",
    name: "Nyamagabe Dojo",
    province: "Southern Province",
    district: "Nyamagabe",
    city: "Nyamagabe",
    headCoach: "Immaculee Mukamana",
    email: "nyamagabe@example.rw",
    phone: "+250 788 000 108",
    athletes: 29,
    founded: 2019,
    schedule: "Mon / Thu, 16:00 - 18:00",
    description: "Rural development club supported by the federation grassroots fund.",
  },
];

export type Athlete = {
  id: string;
  slug: string;
  name: string;
  gender: "Male" | "Female";
  born: number;
  province: Province;
  club: string;
  coach: string;
  discipline: "Kumite" | "Kata" | "Kumite & Kata";
  weight: string;
  ageCategory: "Cadet" | "Junior" | "U21" | "Senior";
  belt: string;
  points: number;
  gold: number;
  silver: number;
  bronze: number;
  competitions: number;
};

export const athletes: Athlete[] = [
  {
    id: "RWF-KRT-2026-0001",
    slug: "eric-mugabo",
    name: "Eric Mugabo",
    gender: "Male",
    born: 1999,
    province: "Kigali City",
    club: "Kigali Shotokan Dojo",
    coach: "Jean Bosco Habimana",
    discipline: "Kumite",
    weight: "-75 kg",
    ageCategory: "Senior",
    belt: "Black 2nd Dan",
    points: 1480,
    gold: 6,
    silver: 2,
    bronze: 1,
    competitions: 14,
  },
  {
    id: "RWF-KRT-2026-0002",
    slug: "diane-uwimana",
    name: "Diane Uwimana",
    gender: "Female",
    born: 2001,
    province: "Kigali City",
    club: "Amahoro Karate Club",
    coach: "Claudine Uwase",
    discipline: "Kata",
    weight: "N/A",
    ageCategory: "Senior",
    belt: "Black 1st Dan",
    points: 1395,
    gold: 5,
    silver: 3,
    bronze: 2,
    competitions: 16,
  },
  {
    id: "RWF-KRT-2026-0003",
    slug: "olivier-nkurunziza",
    name: "Olivier Nkurunziza",
    gender: "Male",
    born: 2004,
    province: "Northern Province",
    club: "Musanze Karate Academy",
    coach: "Alphonse Nsengimana",
    discipline: "Kumite",
    weight: "-67 kg",
    ageCategory: "U21",
    belt: "Brown",
    points: 1120,
    gold: 4,
    silver: 1,
    bronze: 3,
    competitions: 11,
  },
  {
    id: "RWF-KRT-2026-0004",
    slug: "aline-mutesi",
    name: "Aline Mutesi",
    gender: "Female",
    born: 2008,
    province: "Western Province",
    club: "Rubavu Seibukan",
    coach: "Solange Ingabire",
    discipline: "Kumite",
    weight: "-54 kg",
    ageCategory: "Cadet",
    belt: "Blue",
    points: 940,
    gold: 3,
    silver: 2,
    bronze: 1,
    competitions: 8,
  },
  {
    id: "RWF-KRT-2026-0005",
    slug: "fabrice-iradukunda",
    name: "Fabrice Iradukunda",
    gender: "Male",
    born: 2006,
    province: "Southern Province",
    club: "Huye University Dojo",
    coach: "Patrick Niyonzima",
    discipline: "Kumite & Kata",
    weight: "-60 kg",
    ageCategory: "Junior",
    belt: "Brown",
    points: 880,
    gold: 2,
    silver: 3,
    bronze: 2,
    competitions: 10,
  },
  {
    id: "RWF-KRT-2026-0006",
    slug: "peace-ishimwe",
    name: "Peace Ishimwe",
    gender: "Female",
    born: 2003,
    province: "Eastern Province",
    club: "Rwamagana Karate Kai",
    coach: "Daniel Rukundo",
    discipline: "Kata",
    weight: "N/A",
    ageCategory: "U21",
    belt: "Black 1st Dan",
    points: 820,
    gold: 2,
    silver: 2,
    bronze: 4,
    competitions: 12,
  },
  {
    id: "RWF-KRT-2026-0007",
    slug: "kevin-hakizimana",
    name: "Kevin Hakizimana",
    gender: "Male",
    born: 1997,
    province: "Kigali City",
    club: "Nyarugenge Budokan",
    coach: "Eric Mugisha",
    discipline: "Kata",
    weight: "N/A",
    ageCategory: "Senior",
    belt: "Black 3rd Dan",
    points: 780,
    gold: 2,
    silver: 1,
    bronze: 3,
    competitions: 15,
  },
  {
    id: "RWF-KRT-2026-0008",
    slug: "gloria-byiringiro",
    name: "Gloria Byiringiro",
    gender: "Female",
    born: 2009,
    province: "Southern Province",
    club: "Nyamagabe Dojo",
    coach: "Immaculee Mukamana",
    discipline: "Kumite",
    weight: "-47 kg",
    ageCategory: "Cadet",
    belt: "Green",
    points: 610,
    gold: 1,
    silver: 2,
    bronze: 2,
    competitions: 6,
  },
];

export type Coach = {
  name: string;
  club: string;
  level: "Level 1" | "Level 2" | "Level 3" | "National" | "International";
  specialization: "Kata" | "Kumite" | "Kata & Kumite";
  experience: number;
  email: string;
  certificationExpiry: string;
  status: "Active" | "Renewal due";
};

export const coaches: Coach[] = [
  {
    name: "Jean Bosco Habimana",
    club: "Kigali Shotokan Dojo",
    level: "International",
    specialization: "Kumite",
    experience: 18,
    email: "jb.habimana@example.rw",
    certificationExpiry: "2027-12-31",
    status: "Active",
  },
  {
    name: "Claudine Uwase",
    club: "Amahoro Karate Club",
    level: "National",
    specialization: "Kata",
    experience: 12,
    email: "c.uwase@example.rw",
    certificationExpiry: "2026-11-30",
    status: "Active",
  },
  {
    name: "Eric Mugisha",
    club: "Nyarugenge Budokan",
    level: "Level 3",
    specialization: "Kata & Kumite",
    experience: 15,
    email: "e.mugisha@example.rw",
    certificationExpiry: "2026-06-30",
    status: "Renewal due",
  },
  {
    name: "Alphonse Nsengimana",
    club: "Musanze Karate Academy",
    level: "Level 2",
    specialization: "Kumite",
    experience: 9,
    email: "a.nsengimana@example.rw",
    certificationExpiry: "2027-03-31",
    status: "Active",
  },
  {
    name: "Solange Ingabire",
    club: "Rubavu Seibukan",
    level: "Level 2",
    specialization: "Kumite",
    experience: 7,
    email: "s.ingabire@example.rw",
    certificationExpiry: "2027-01-31",
    status: "Active",
  },
  {
    name: "Immaculee Mukamana",
    club: "Nyamagabe Dojo",
    level: "Level 1",
    specialization: "Kata",
    experience: 5,
    email: "i.mukamana@example.rw",
    certificationExpiry: "2026-09-30",
    status: "Renewal due",
  },
];

export type Official = {
  name: string;
  category:
    | "International Referee"
    | "National Referee"
    | "Judge"
    | "Technical Official"
    | "Competition Manager"
    | "Medical Official";
  license: string;
  experience: number;
  expiry: string;
  status: "Active" | "Renewal due";
};

export const officials: Official[] = [
  {
    name: "Theoneste Kayitare",
    category: "International Referee",
    license: "RWF-REF-0012",
    experience: 16,
    expiry: "2028-01-31",
    status: "Active",
  },
  {
    name: "Josiane Umutoni",
    category: "National Referee",
    license: "RWF-REF-0031",
    experience: 9,
    expiry: "2026-10-31",
    status: "Active",
  },
  {
    name: "Emmanuel Bizimana",
    category: "Judge",
    license: "RWF-JUD-0044",
    experience: 11,
    expiry: "2027-05-31",
    status: "Active",
  },
  {
    name: "Chantal Mukandayisenga",
    category: "Technical Official",
    license: "RWF-TEC-0008",
    experience: 6,
    expiry: "2026-08-31",
    status: "Renewal due",
  },
  {
    name: "Samuel Ntwari",
    category: "Competition Manager",
    license: "RWF-MGR-0003",
    experience: 13,
    expiry: "2027-12-31",
    status: "Active",
  },
  {
    name: "Dr. Yvonne Kamikazi",
    category: "Medical Official",
    license: "RWF-MED-0002",
    experience: 10,
    expiry: "2027-07-31",
    status: "Active",
  },
];

export type Competition = {
  slug: string;
  name: string;
  type: string;
  venue: string;
  city: string;
  date: string;
  deadline: string;
  fee: string;
  disciplines: string;
  categories: string;
  maxAthletes: number;
  status: "Registration open" | "Registration closed" | "Completed";
  summary: string;
};

export const competitions: Competition[] = [
  {
    slug: "national-championship-2026",
    name: "Rwanda National Karate Championship 2026",
    type: "National Championship",
    venue: "BK Arena",
    city: "Kigali",
    date: "2026-10-17",
    deadline: "2026-10-03",
    fee: "RWF 15,000",
    disciplines: "Kata, Kumite",
    categories: "Cadet, Junior, U21, Senior",
    maxAthletes: 400,
    status: "Registration open",
    summary:
      "The flagship national event determining national team selection for the coming season.",
  },
  {
    slug: "kigali-open-2026",
    name: "Kigali Open Tournament 2026",
    type: "Open Tournament",
    venue: "Petit Stade",
    city: "Kigali",
    date: "2026-11-21",
    deadline: "2026-11-07",
    fee: "RWF 10,000",
    disciplines: "Kumite",
    categories: "Junior, U21, Senior",
    maxAthletes: 250,
    status: "Registration open",
    summary: "Open invitation tournament welcoming clubs from across the region.",
  },
  {
    slug: "youth-championship-2026",
    name: "National Youth Championship 2026",
    type: "Youth Championship",
    venue: "Musanze Sports Hall",
    city: "Musanze",
    date: "2026-12-05",
    deadline: "2026-11-20",
    fee: "RWF 7,000",
    disciplines: "Kata, Kumite",
    categories: "U10, U12, Cadet",
    maxAthletes: 300,
    status: "Registration open",
    summary: "Development-focused championship for the federation's youngest athletes.",
  },
  {
    slug: "provincial-championship-2026",
    name: "Provincial Championships 2026",
    type: "Provincial Championship",
    venue: "Multiple venues",
    city: "Nationwide",
    date: "2026-08-15",
    deadline: "2026-08-01",
    fee: "RWF 5,000",
    disciplines: "Kata, Kumite",
    categories: "All age categories",
    maxAthletes: 500,
    status: "Completed",
    summary: "Qualifying rounds held in all five provinces ahead of the national final.",
  },
];

export const results = [
  {
    competition: "Provincial Championships 2026",
    category: "Senior Male Kumite -75 kg",
    gold: "Eric Mugabo",
    silver: "Fabrice Iradukunda",
    bronze: "Olivier Nkurunziza",
  },
  {
    competition: "Provincial Championships 2026",
    category: "Senior Female Kata",
    gold: "Diane Uwimana",
    silver: "Peace Ishimwe",
    bronze: "Gloria Byiringiro",
  },
  {
    competition: "Provincial Championships 2026",
    category: "Cadet Female Kumite -54 kg",
    gold: "Aline Mutesi",
    silver: "Gloria Byiringiro",
    bronze: "Peace Ishimwe",
  },
  {
    competition: "Kigali Club League 2026",
    category: "Senior Male Kata",
    gold: "Kevin Hakizimana",
    silver: "Eric Mugabo",
    bronze: "Fabrice Iradukunda",
  },
];

export const medalTable = [
  { club: "Kigali Shotokan Dojo", gold: 12, silver: 7, bronze: 5 },
  { club: "Amahoro Karate Club", gold: 9, silver: 8, bronze: 6 },
  { club: "Nyarugenge Budokan", gold: 7, silver: 5, bronze: 9 },
  { club: "Musanze Karate Academy", gold: 5, silver: 6, bronze: 4 },
  { club: "Huye University Dojo", gold: 4, silver: 4, bronze: 7 },
  { club: "Rubavu Seibukan", gold: 3, silver: 5, bronze: 3 },
  { club: "Rwamagana Karate Kai", gold: 2, silver: 3, bronze: 5 },
  { club: "Nyamagabe Dojo", gold: 1, silver: 2, bronze: 3 },
];

export const news = [
  {
    slug: "national-team-camp-opens-in-kigali",
    title: "National team camp opens in Kigali",
    category: "National News",
    author: "Federation Communications",
    date: "2026-09-12",
    excerpt:
      "Forty athletes report to the capital for a two-week residential camp ahead of the national championship.",
    body: "The federation has opened its pre-season residential camp at the national training centre in Kigali. Forty selected athletes from eighteen clubs will train twice daily under the national coaching staff, with sessions covering kumite tactics, kata refinement, strength work and competition nutrition. Technical officials will also use the camp to trial updated scoring procedures ahead of the championship season.",
  },
  {
    slug: "referee-seminar-certifies-new-judges",
    title: "Referee seminar certifies fourteen new judges",
    category: "Announcements",
    author: "Technical Commission",
    date: "2026-09-04",
    excerpt:
      "A three-day course in Musanze has expanded the national pool of qualified officials.",
    body: "Fourteen candidates passed written and practical assessments at the referee and judging seminar hosted in Musanze. The course covered the current competition rules, tatami management, scoring consistency and athlete safety protocols. Newly certified officials will shadow senior referees at provincial events before receiving full national licences.",
  },
  {
    slug: "youth-programme-reaches-thirty-schools",
    title: "Youth programme reaches thirty schools",
    category: "Training",
    author: "Development Office",
    date: "2026-08-26",
    excerpt:
      "The schools initiative now delivers weekly karate sessions in every province.",
    body: "The federation's schools initiative has expanded to thirty participating schools nationwide. Each school receives coaching support, basic equipment and a termly inter-school competition. The programme aims to build a sustainable pipeline of cadet athletes while promoting discipline, respect and physical literacy among young people.",
  },
  {
    slug: "provincial-championships-conclude",
    title: "Provincial championships conclude with record entries",
    category: "Competitions",
    author: "Competition Department",
    date: "2026-08-18",
    excerpt:
      "More than four hundred athletes competed across the five provincial qualifying events.",
    body: "The 2026 provincial championships closed with the highest participation on record. Kigali City topped the combined medal count, while strong performances from western and northern clubs signalled a broadening competitive base. Qualified athletes now progress to the national championship in October.",
  },
];

export const events = [
  { date: "2026-09-28", title: "Coach Seminar — Level 2", type: "Coach Seminar", city: "Kigali" },
  { date: "2026-10-10", title: "National Belt Examination", type: "Belt Examination", city: "Kigali" },
  { date: "2026-10-17", title: "National Karate Championship", type: "Competition", city: "Kigali" },
  { date: "2026-11-02", title: "Referee Refresher Seminar", type: "Referee Seminar", city: "Huye" },
  { date: "2026-11-21", title: "Kigali Open Tournament", type: "Competition", city: "Kigali" },
  { date: "2026-12-05", title: "National Youth Championship", type: "Competition", city: "Musanze" },
  { date: "2026-12-19", title: "Annual General Meeting", type: "AGM", city: "Kigali" },
];

export const documents = [
  { title: "Federation Statutes 2026", category: "Rules & Regulations", size: "PDF · 1.2 MB", updated: "2026-01-15" },
  { title: "National Competition Rules", category: "Competition Rules", size: "PDF · 860 KB", updated: "2026-02-08" },
  { title: "Athlete Registration Form", category: "Registration Forms", size: "PDF · 210 KB", updated: "2026-03-01" },
  { title: "Club Affiliation Form", category: "Registration Forms", size: "PDF · 190 KB", updated: "2026-03-01" },
  { title: "Safeguarding Policy", category: "Policies", size: "PDF · 430 KB", updated: "2026-04-11" },
  { title: "Anti-Doping Policy", category: "Policies", size: "PDF · 380 KB", updated: "2026-04-11" },
  { title: "Annual Report 2025", category: "Annual Reports", size: "PDF · 3.4 MB", updated: "2026-05-30" },
  { title: "Strategic Plan 2026-2030", category: "Strategic Plans", size: "PDF · 2.1 MB", updated: "2026-06-12" },
  { title: "Circular 04/2026 — Grading Calendar", category: "Circulars", size: "PDF · 120 KB", updated: "2026-07-04" },
  { title: "Provincial Championships Results", category: "Competition Results", size: "PDF · 640 KB", updated: "2026-08-19" },
];

export const beltLevels = [
  "White",
  "Yellow",
  "Orange",
  "Green",
  "Blue",
  "Purple",
  "Brown",
  "Black",
];
