// FERWAKA Backend REST API Server
// Uses Express when installed, with built-in Node.js HTTP fallback for zero-dependency reliability.

const PORT = process.env.PORT || 5000;

// Shared data store
const mockAthletes = [
  { id: "RWF-KRT-2026-0001", name: "Eric Mugabo", gender: "Male", province: "Kigali City", club: "Kigali Shotokan Dojo", belt: "Black 2nd Dan", points: 1480, gold: 6, silver: 2, bronze: 1, discipline: "Kumite" },
  { id: "RWF-KRT-2026-0002", name: "Diane Uwimana", gender: "Female", province: "Kigali City", club: "Amahoro Karate Club", belt: "Black 1st Dan", points: 1395, gold: 5, silver: 3, bronze: 2, discipline: "Kata" },
  { id: "RWF-KRT-2026-0003", name: "Olivier Nkurunziza", gender: "Male", province: "Northern Province", club: "Musanze Karate Academy", belt: "Brown", points: 1120, gold: 4, silver: 1, bronze: 3, discipline: "Kumite" },
  { id: "RWF-KRT-2026-0004", name: "Aline Mutesi", gender: "Female", province: "Western Province", club: "Rubavu Seibukan", belt: "Blue", points: 940, gold: 3, silver: 2, bronze: 1, discipline: "Kumite" },
  { id: "RWF-KRT-2026-0005", name: "Fabrice Iradukunda", gender: "Male", province: "Southern Province", club: "Huye University Dojo", belt: "Brown", points: 880, gold: 2, silver: 3, bronze: 2, discipline: "Kumite & Kata" },
  { id: "RWF-KRT-2026-0006", name: "Peace Ishimwe", gender: "Female", province: "Eastern Province", club: "Rwamagana Karate Kai", belt: "Black 1st Dan", points: 820, gold: 2, silver: 2, bronze: 4, discipline: "Kata" },
  { id: "RWF-KRT-2026-0007", name: "Kevin Hakizimana", gender: "Male", province: "Kigali City", club: "Nyarugenge Budokan", belt: "Black 3rd Dan", points: 780, gold: 2, silver: 1, bronze: 3, discipline: "Kata" },
  { id: "RWF-KRT-2026-0008", name: "Gloria Byiringiro", gender: "Female", province: "Southern Province", club: "Nyamagabe Dojo", belt: "Green", points: 610, gold: 1, silver: 2, bronze: 2, discipline: "Kumite" },
];

const mockAuditLogs = [
  { id: 1, user: "Super Admin", action: "CREATE_COMPETITION", module: "Competitions", record: "national-championship-2026", date: "2026-09-20 14:10", status: "Success" },
  { id: 2, user: "Club Admin (Shotokan)", action: "REGISTER_ATHLETE", module: "Athletes", record: "RWF-KRT-2026-0001", date: "2026-09-21 09:30", status: "Success" },
  { id: 3, user: "Technical Director", action: "APPROVE_GRADING", module: "Grading", record: "RWF-CERT-GRD-2026-0045", date: "2026-09-21 11:15", status: "Success" },
];

let appInstance = null;

try {
  const express = require("express");
  const cors = require("cors");
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", organization: "Rwanda Karate Federation (FERWAKA)", version: "1.0.0", mode: "express" });
  });

  app.get("/api/athletes", (req, res) => {
    res.json({ total: mockAthletes.length, data: mockAthletes });
  });

  app.get("/api/audit-logs", (req, res) => {
    res.json(mockAuditLogs);
  });

  app.get("/api/reports/summary", (req, res) => {
    res.json({ totalAthletes: mockAthletes.length, activeClubs: 8, certifiedCoaches: 5, annualRevenueRwf: 18500000 });
  });

  appInstance = app;
  if (require.main === module) {
    app.listen(PORT, () => console.log(`[FERWAKA API - Express] listening on http://localhost:${PORT}`));
  }
} catch (e) {
  // Fallback to native Node.js HTTP server
  const http = require("http");
  const url = require("url");

  const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Content-Type", "application/json");

    if (req.method === "OPTIONS") {
      res.writeHead(204);
      return res.end();
    }

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    if (pathname === "/api/health") {
      res.writeHead(200);
      return res.end(JSON.stringify({ status: "healthy", organization: "Rwanda Karate Federation (FERWAKA)", version: "1.0.0", mode: "node-http" }));
    }

    if (pathname === "/api/athletes") {
      res.writeHead(200);
      return res.end(JSON.stringify({ total: mockAthletes.length, data: mockAthletes }));
    }

    if (pathname === "/api/audit-logs") {
      res.writeHead(200);
      return res.end(JSON.stringify(mockAuditLogs));
    }

    if (pathname === "/api/reports/summary") {
      res.writeHead(200);
      return res.end(JSON.stringify({ totalAthletes: mockAthletes.length, activeClubs: 8, certifiedCoaches: 5, annualRevenueRwf: 18500000 }));
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: "Endpoint not found" }));
  });

  if (require.main === module) {
    server.listen(PORT, () => {
      console.log(`[FERWAKA API - Native HTTP] listening on http://localhost:${PORT}`);
    });
  }
  appInstance = server;
}

module.exports = appInstance;
