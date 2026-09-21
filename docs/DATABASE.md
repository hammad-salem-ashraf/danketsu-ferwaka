# FERWAKA Relational Database Architecture

The Rwanda Karate Federation database is built on MySQL 8.0+ using the InnoDB engine with full ACID compliance and UTF8MB4 encoding.

## Schema Location
- Schema: [`backend/database/schema.sql`](file:///d:/danketsu-ferwaka/backend/database/schema.sql)
- Seed: [`backend/database/seed.sql`](file:///d:/danketsu-ferwaka/backend/database/seed.sql)

## Primary Tables (26 Normalized Tables)
1. **`users`** - User accounts, password hashes, 2FA flags, role references.
2. **`roles` & `permissions`** - RBAC hierarchy (Super Admin, Club Admin, Athlete, Coach, Referee, Finance).
3. **`clubs`** - Affiliated dojos across Rwanda's 5 provinces.
4. **`coaches`** - Certified coaches (Levels 1-3, National, International) with license tracking.
5. **`athletes`** - Registered karatekas with unique federation ID `RWF-KRT-YYYY-XXXX`.
6. **`officials`** - Referees, judges, technical delegates.
7. **`belt_levels`** - 8 Kyu/Dan ranks from White to 8th Dan Black Belt.
8. **`grading_examinations` & `grading_candidates`** - Belt progression records.
9. **`competitions` & `competition_categories`** - National & provincial championships.
10. **`competition_registrations`** - Tournament athlete entries & statuses.
11. **`matches`** - Bracket nodes, tatami allocation, live scores, round progression.
12. **`rankings` & `medals`** - Points accumulation & club medal tables.
13. **`certificates`** - Official verifiable certificates with QR signatures.
14. **`memberships`** - Annual membership licenses & renewals.
15. **`payments`** - Mobile Money (MTN/Airtel), Bank, and Card transactions.
16. **`news` & `events` & `gallery` & `documents`** - Federation content management.
17. **`audit_logs`** - Immutable administrative audit trails.
