const express = require("express");
const router = express.Router();
const { requireRole, JWT_SECRET } = require("../middleware/auth");

// Mock in-memory state store mirroring federation.ts data
let mockAthletes = [
  { id: "RWF-KRT-2026-0001", name: "Eric Mugabo", gender: "Male", province: "Kigali City", club: "Kigali Shotokan Dojo", belt: "Black 2nd Dan", points: 1480, gold: 6, silver: 2, bronze: 1, discipline: "Kumite" },
  { id: "RWF-KRT-2026-0002", name: "Diane Uwimana", gender: "Female", province: "Kigali City", club: "Amahoro Karate Club", belt: "Black 1st Dan", points: 1395, gold: 5, silver: 3, bronze: 2, discipline: "Kata" },
  { id: "RWF-KRT-2026-0003", name: "Olivier Nkurunziza", gender: "Male", province: "Northern Province", club: "Musanze Karate Academy", belt: "Brown", points: 1120, gold: 4, silver: 1, bronze: 3, discipline: "Kumite" },
  { id: "RWF-KRT-2026-0004", name: "Aline Mutesi", gender: "Female", province: "Western Province", club: "Rubavu Seibukan", belt: "Blue", points: 940, gold: 3, silver: 2, bronze: 1, discipline: "Kumite" },
  { id: "RWF-KRT-2026-0005", name: "Fabrice Iradukunda", gender: "Male", province: "Southern Province", club: "Huye University Dojo", belt: "Brown", points: 880, gold: 2, silver: 3, bronze: 2, discipline: "Kumite & Kata" },
  { id: "RWF-KRT-2026-0006", name: "Peace Ishimwe", gender: "Female", province: "Eastern Province", club: "Rwamagana Karate Kai", belt: "Black 1st Dan", points: 820, gold: 2, silver: 2, bronze: 4, discipline: "Kata" },
  { id: "RWF-KRT-2026-0007", name: "Kevin Hakizimana", gender: "Male", province: "Kigali City", club: "Nyarugenge Budokan", belt: "Black 3rd Dan", points: 780, gold: 2, silver: 1, bronze: 3, discipline: "Kata" },
  { id: "RWF-KRT-2026-0008", name: "Gloria Byiringiro", gender: "Female", province: "Southern Province", club: "Nyamagabe Dojo", belt: "Green", points: 610, gold: 1, silver: 2, bronze: 2, discipline: "Kumite" },
];

let mockAuditLogs = [
  { id: 1, user: "Super Admin", action: "CREATE_COMPETITION", module: "Competitions", record: "national-championship-2026", date: "2026-09-20 14:10", status: "Success" },
  { id: 2, user: "Club Admin", action: "REGISTER_ATHLETE", module: "Athletes", record: "RWF-KRT-2026-0001", date: "2026-09-21 09:30", status: "Success" },
  { id: 3, user: "Technical Director", action: "APPROVE_GRADING", module: "Grading", record: "RWF-CERT-GRD-2026-0045", date: "2026-09-21 11:15", status: "Success" },
];

// --- AUTH ROUTE ---
router.post("/auth/login", (req, res) => {
  const { email, role } = req.body;
  const userRole = role || "SUPER_ADMIN";
  const user = {
    id: 1,
    name: email ? email.split("@")[0].toUpperCase() : "Admin Officer",
    email: email || "admin@ferwaka.rw",
    role: userRole,
  };

  try {
    const jwt = require("jsonwebtoken");
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: "24h" });
    res.json({ token, user });
  } catch (e) {
    res.json({ token: "demo-jwt-token-2026", user });
  }
});

// --- ATHLETES ---
router.get("/athletes", (req, res) => {
  const { province, discipline, search } = req.query;
  let result = [...mockAthletes];
  if (province) result = result.filter(a => a.province === province);
  if (discipline) result = result.filter(a => a.discipline.includes(discipline));
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(a => a.name.toLowerCase().includes(q) || a.club.toLowerCase().includes(q));
  }
  res.json({ total: result.length, data: result });
});

router.post("/athletes", (req, res) => {
  const newAthlete = {
    id: `RWF-KRT-2026-000${mockAthletes.length + 1}`,
    ...req.body,
    points: 100,
    gold: 0,
    silver: 0,
    bronze: 0,
    competitions: 0,
  };
  mockAthletes.unshift(newAthlete);
  mockAuditLogs.unshift({
    id: mockAuditLogs.length + 1,
    user: "System / Online Form",
    action: "ATHLETE_REGISTERED",
    module: "Athletes",
    record: newAthlete.id,
    date: new Date().toISOString().replace("T", " ").substring(0, 16),
    status: "Success",
  });
  res.status(201).json(newAthlete);
});

// Mock clubs in-memory store
let mockClubs = [
  {
    slug: "kigali-shotokan",
    name: "Kigali Shotokan Dojo",
    province: "Kigali City",
    district: "Gasabo",
    city: "Kigali",
    headCoach: "Sensei Emmanuel Habimana",
    email: "shotokan.kigali@ferwaka.rw",
    phone: "+250 788 123 456",
    athletes: 64,
    founded: 2012,
    schedule: "Mon, Wed, Fri 18:00 - 20:00",
    description: "Premier traditional Shotokan dojo focusing on kata excellence and youth development.",
  },
  {
    slug: "amahoro-karate-club",
    name: "Amahoro Karate Club",
    province: "Kigali City",
    district: "Gasabo",
    city: "Kigali",
    headCoach: "Sensei Claude Nkurunziza",
    email: "amahoro.dojo@ferwaka.rw",
    phone: "+250 788 234 567",
    athletes: 52,
    founded: 2015,
    schedule: "Tue, Thu 17:30 - 19:30 | Sat 09:00 - 11:00",
    description: "Dynamic kumite-focused dojo operating adjacent to Amahoro National Stadium.",
  },
];

// --- CLUBS ENDPOINTS ---
router.get("/clubs", (req, res) => {
  const { province, search } = req.query;
  let result = [...mockClubs];
  if (province && province !== "All") {
    result = result.filter((c) => c.province === province);
  }
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.headCoach.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q)
    );
  }
  res.json({ total: result.length, data: result });
});

router.post("/clubs", requireRole(["SUPER_ADMIN", "FEDERATION_ADMIN"]), (req, res) => {
  const { name, province, district, city, headCoach, email, phone, athletes, founded, schedule, description } = req.body;
  if (!name || !province || !district || !headCoach) {
    return res.status(400).json({ error: "Missing required club fields: name, province, district, headCoach" });
  }

  const baseSlug = name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const slug = mockClubs.some((c) => c.slug === baseSlug)
    ? `${baseSlug}-${Date.now().toString().slice(-4)}`
    : baseSlug;

  const newClub = {
    slug,
    name: name.trim(),
    province,
    district: district.trim(),
    city: (city || district).trim(),
    headCoach: headCoach.trim(),
    email: email || `info@${slug}.rw`,
    phone: phone || "+250 788 000 000",
    athletes: Number(athletes) || 0,
    founded: Number(founded) || new Date().getFullYear(),
    schedule: schedule || "Mon, Wed, Fri 17:30 - 19:30",
    description: description || `Official FERWAKA accredited karate dojo located in ${district}, ${province}.`,
  };

  mockClubs.unshift(newClub);

  mockAuditLogs.unshift({
    id: mockAuditLogs.length + 1,
    user: req.user?.email || "Super Admin",
    action: "REGISTER_CLUB",
    module: "Clubs",
    record: newClub.slug,
    date: new Date().toISOString().replace("T", " ").substring(0, 16),
    status: "Success",
  });

  res.status(201).json(newClub);
});

router.delete("/clubs/:slug", requireRole(["SUPER_ADMIN"]), (req, res) => {
  const { slug } = req.params;
  const index = mockClubs.findIndex((c) => c.slug === slug);
  if (index === -1) {
    return res.status(404).json({ error: "Club not found" });
  }

  const removed = mockClubs.splice(index, 1)[0];
  mockAuditLogs.unshift({
    id: mockAuditLogs.length + 1,
    user: req.user?.email || "Super Admin",
    action: "REVOKE_CLUB_AFFILIATION",
    module: "Clubs",
    record: slug,
    date: new Date().toISOString().replace("T", " ").substring(0, 16),
    status: "Success",
  });

  res.json({ message: `Club ${removed.name} affiliation successfully revoked`, slug });
});

// --- AUDIT LOGS ---
router.get("/audit-logs", requireRole(["SUPER_ADMIN", "FEDERATION_ADMIN"]), (req, res) => {
  res.json(mockAuditLogs);
});

// --- REPORTS SUMMARY ---
router.get("/reports/summary", (req, res) => {
  res.json({
    totalAthletes: mockAthletes.length,
    activeClubs: 8,
    certifiedCoaches: 5,
    annualRevenueRwf: 18500000,
    provincesCovered: 5,
    athletesByProvince: {
      "Kigali City": 3,
      "Northern Province": 1,
      "Southern Province": 2,
      "Western Province": 1,
      "Eastern Province": 1,
    }
  });
});

module.exports = router;
