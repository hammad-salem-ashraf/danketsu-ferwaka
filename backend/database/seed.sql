-- ==========================================================
-- RWANDA KARATE FEDERATION (FERWAKA) SEED DATA
-- Demonstration dataset for Rwanda national karate platform
-- ==========================================================

USE ferwaka_db;

-- Roles
INSERT INTO roles (id, name, description) VALUES
(1, 'SUPER_ADMIN', 'Complete federation management and infrastructure oversight'),
(2, 'FEDERATION_ADMIN', 'Federation secretariat and competition managers'),
(3, 'CLUB_ADMIN', 'Club administrators and dojo leaders'),
(4, 'ATHLETE', 'Registered competitive and grassroots athletes'),
(5, 'COACH', 'Certified national and club coaches'),
(6, 'REFEREE', 'National and international certified tatami officials'),
(7, 'FINANCE_OFFICER', 'Treasurer and membership billing management'),
(8, 'VIEWER', 'Public member and observer');

-- Belt Levels
INSERT INTO belt_levels (id, name, rank_order, color_code, minimum_months, requirements) VALUES
(1, 'White Belt (9th Kyu)', 1, '#FFFFFF', 0, 'Basic stances, etiquette, rei, choku-zuki'),
(2, 'Yellow Belt (8th Kyu)', 2, '#FDE047', 3, 'Heian Shodan / Taikyoku Shodan, gedan barai, mae geri'),
(3, 'Orange Belt (7th Kyu)', 3, '#FB923C', 3, 'Heian Nidan, age uke, soto uke, basic ippon kumite'),
(4, 'Green Belt (6th Kyu)', 4, '#22C55E', 4, 'Heian Sandan, mawashi geri, yoko geri keage'),
(5, 'Blue Belt (5th-4th Kyu)', 5, '#3B82F6', 6, 'Heian Yondan & Godan, jiyu ippon kumite, combination kicks'),
(6, 'Purple Belt (3rd Kyu)', 6, '#A855F7', 6, 'Tekki Shodan / Bassai Dai basics, controlled free sparring'),
(7, 'Brown Belt (2nd-1st Kyu)', 7, '#78350F', 9, 'Bassai Dai, Kanku Dai, advanced kumite tactics, referee rules'),
(8, 'Black Belt 1st Dan (Shodan)', 8, '#0F172A', 12, 'Mastery of foundational kata, full jiyu kumite, coaching theory');

-- Clubs across 5 Provinces of Rwanda
INSERT INTO clubs (id, name, slug, province, district, city, head_coach, contact_email, contact_phone, founded_year, training_schedule, description, status) VALUES
(1, 'Kigali Shotokan Dojo', 'kigali-shotokan', 'Kigali City', 'Gasabo', 'Kigali', 'Jean Bosco Habimana', 'info@kigalishotokan.example.rw', '+250 788 000 101', 2004, 'Mon / Wed / Fri, 17:00 - 19:30', 'Flagship dojo with strong cadet and junior kumite squads.', 'active'),
(2, 'Amahoro Karate Club', 'amahoro-karate', 'Kigali City', 'Kicukiro', 'Kigali', 'Claudine Uwase', 'contact@amahorokarate.example.rw', '+250 788 000 102', 2011, 'Tue / Thu / Sat, 16:00 - 18:00', 'Community club focused on youth participation and female athlete development.', 'active'),
(3, 'Nyarugenge Budokan', 'nyarugenge-budokan', 'Kigali City', 'Nyarugenge', 'Kigali', 'Eric Mugisha', 'budokan@example.rw', '+250 788 000 103', 2008, 'Mon - Thu, 18:00 - 20:00', 'Traditional Goju-Ryu dojo with a record of national kata medals.', 'active'),
(4, 'Musanze Karate Academy', 'musanze-karate', 'Northern Province', 'Musanze', 'Musanze', 'Alphonse Nsengimana', 'academy@musanzekarate.example.rw', '+250 788 000 104', 2014, 'Wed / Fri / Sun, 15:00 - 17:30', 'Regional centre serving schools across the northern volcanic region.', 'active'),
(5, 'Huye University Dojo', 'huye-dojo', 'Southern Province', 'Huye', 'Huye', 'Patrick Niyonzima', 'dojo@huye.example.rw', '+250 788 000 105', 2009, 'Tue / Thu, 17:30 - 20:00', 'University-based club combining student and community membership.', 'active'),
(6, 'Rubavu Seibukan', 'rubavu-seibukan', 'Western Province', 'Rubavu', 'Gisenyi', 'Solange Ingabire', 'seibukan@example.rw', '+250 788 000 106', 2016, 'Mon / Wed / Sat, 16:30 - 18:30', 'Lakeside dojo known for developing cadet and youth kumite talent.', 'active'),
(7, 'Rwamagana Karate Kai', 'rwamagana-kai', 'Eastern Province', 'Rwamagana', 'Rwamagana', 'Daniel Rukundo', 'kai@example.rw', '+250 788 000 107', 2018, 'Tue / Fri, 17:00 - 19:00', 'Growing eastern club with an active school outreach programme.', 'active'),
(8, 'Nyamagabe Dojo', 'nyamagabe-dojo', 'Southern Province', 'Nyamagabe', 'Nyamagabe', 'Immaculee Mukamana', 'nyamagabe@example.rw', '+250 788 000 108', 2019, 'Mon / Thu, 16:00 - 18:00', 'Rural development club supported by the federation grassroots fund.', 'active');

-- Coaches
INSERT INTO coaches (id, club_id, full_name, certification_level, specialization, experience_years, contact_email, license_number, certification_expiry, status) VALUES
(1, 1, 'Jean Bosco Habimana', 'International', 'Kumite', 18, 'jb.habimana@example.rw', 'RWF-COA-0001', '2027-12-31', 'Active'),
(2, 2, 'Claudine Uwase', 'National', 'Kata', 12, 'c.uwase@example.rw', 'RWF-COA-0002', '2026-11-30', 'Active'),
(3, 3, 'Eric Mugisha', 'Level 3', 'Kata & Kumite', 15, 'e.mugisha@example.rw', 'RWF-COA-0003', '2026-06-30', 'Renewal due'),
(4, 4, 'Alphonse Nsengimana', 'Level 2', 'Kumite', 9, 'a.nsengimana@example.rw', 'RWF-COA-0004', '2027-03-31', 'Active'),
(5, 6, 'Solange Ingabire', 'Level 2', 'Kumite', 7, 's.ingabire@example.rw', 'RWF-COA-0005', '2027-01-31', 'Active');

-- Athletes
INSERT INTO athletes (id, club_id, coach_id, belt_level_id, federation_id, slug, first_name, last_name, gender, date_of_birth, province, district, discipline, weight_category, age_category, ranking_points, status) VALUES
(1, 1, 1, 8, 'RWF-KRT-2026-0001', 'eric-mugabo', 'Eric', 'Mugabo', 'Male', '1999-04-12', 'Kigali City', 'Gasabo', 'Kumite', '-75 kg', 'Senior', 1480, 'active'),
(2, 2, 2, 8, 'RWF-KRT-2026-0002', 'diane-uwimana', 'Diane', 'Uwimana', 'Female', '2001-08-20', 'Kigali City', 'Kicukiro', 'Kata', 'Open', 'Senior', 1395, 'active'),
(3, 4, 4, 7, 'RWF-KRT-2026-0003', 'olivier-nkurunziza', 'Olivier', 'Nkurunziza', 'Male', '2004-02-14', 'Northern Province', 'Musanze', 'Kumite', '-67 kg', 'U21', 1120, 'active'),
(4, 6, 5, 5, 'RWF-KRT-2026-0004', 'aline-mutesi', 'Aline', 'Mutesi', 'Female', '2008-11-03', 'Western Province', 'Rubavu', 'Kumite', '-54 kg', 'Cadet', 940, 'active'),
(5, 5, NULL, 7, 'RWF-KRT-2026-0005', 'fabrice-iradukunda', 'Fabrice', 'Iradukunda', 'Male', '2006-07-28', 'Southern Province', 'Huye', 'Kumite & Kata', '-60 kg', 'Junior', 880, 'active'),
(6, 7, NULL, 8, 'RWF-KRT-2026-0006', 'peace-ishimwe', 'Peace', 'Ishimwe', 'Female', '2003-05-19', 'Eastern Province', 'Rwamagana', 'Kata', 'Open', 'U21', 820, 'active'),
(7, 3, 3, 8, 'RWF-KRT-2026-0007', 'kevin-hakizimana', 'Kevin', 'Hakizimana', 'Male', '1997-10-15', 'Kigali City', 'Nyarugenge', 'Kata', 'Open', 'Senior', 780, 'active'),
(8, 8, NULL, 4, 'RWF-KRT-2026-0008', 'gloria-byiringiro', 'Gloria', 'Byiringiro', 'Female', '2009-09-09', 'Southern Province', 'Nyamagabe', 'Kumite', '-47 kg', 'Cadet', 610, 'active');

-- Officials
INSERT INTO officials (id, full_name, category, license_number, experience_years, certification_expiry, status) VALUES
(1, 'Theoneste Kayitare', 'International Referee', 'RWF-REF-0012', 16, '2028-01-31', 'Active'),
(2, 'Josiane Umutoni', 'National Referee', 'RWF-REF-0031', 9, '2026-10-31', 'Active'),
(3, 'Emmanuel Bizimana', 'Judge', 'RWF-JUD-0044', 11, '2027-05-31', 'Active'),
(4, 'Chantal Mukandayisenga', 'Technical Official', 'RWF-TEC-0008', 6, '2026-08-31', 'Renewal due'),
(5, 'Samuel Ntwari', 'Competition Manager', 'RWF-MGR-0003', 13, '2027-12-31', 'Active'),
(6, 'Dr. Yvonne Kamikazi', 'Medical Official', 'RWF-MED-0002', 10, '2027-07-31', 'Active');

-- Competitions
INSERT INTO competitions (id, slug, name, type, venue, city, start_date, end_date, registration_deadline, registration_fee, disciplines, categories, max_athletes, status, summary) VALUES
(1, 'national-championship-2026', 'Rwanda National Karate Championship 2026', 'National Championship', 'BK Arena', 'Kigali', '2026-10-17', '2026-10-18', '2026-10-03', 15000.00, 'Kata, Kumite', 'Cadet, Junior, U21, Senior', 400, 'Registration open', 'The flagship national tournament deciding the official Rwanda National Squad.'),
(2, 'kigali-open-2026', 'Kigali Open Tournament 2026', 'Open Tournament', 'Petit Stade', 'Kigali', '2026-11-21', '2026-11-22', '2026-11-07', 10000.00, 'Kumite', 'Junior, U21, Senior', 250, 'Registration open', 'Open regional invitation championship welcoming elite clubs.'),
(3, 'youth-championship-2026', 'National Youth Championship 2026', 'Youth Championship', 'Musanze Sports Hall', 'Musanze', '2026-12-05', '2026-12-06', '2026-11-20', 7000.00, 'Kata, Kumite', 'U10, U12, Cadet', 300, 'Registration open', 'Grassroots development tournament focused on youth fundamentals.'),
(4, 'provincial-championship-2026', 'Provincial Championships 2026', 'Provincial Championship', 'Multiple Venues', 'Nationwide', '2026-08-15', '2026-08-16', '2026-08-01', 5000.00, 'Kata, Kumite', 'All Categories', 500, 'Completed', 'Qualifying rounds held in all five provinces of Rwanda.');

-- Sample Audit Logs
INSERT INTO audit_logs (user_name, action, module, record_id, ip_address, status, details) VALUES
('Super Admin', 'CREATE_COMPETITION', 'Competitions', 'national-championship-2026', '197.243.22.10', 'Success', 'Created National Karate Championship 2026 in BK Arena'),
('Club Admin (Kigali Shotokan)', 'REGISTER_ATHLETE', 'Athletes', 'RWF-KRT-2026-0001', '197.243.22.45', 'Success', 'Registered Eric Mugabo for Senior Male Kumite -75kg'),
('Technical Director', 'APPROVE_GRADING', 'Grading', 'RWF-CERT-GRD-2026-0045', '197.243.22.10', 'Success', 'Approved 1st Dan Black Belt examination results');

-- System Settings
INSERT INTO settings (setting_key, setting_value, description) VALUES
('federation_name', 'Rwanda Karate Federation (FERWAKA)', 'Official national sports organization name'),
('federation_code', 'FERWAKA', 'Acronym used across national and international registers'),
('points_gold', '100', 'Ranking points awarded for 1st place / Gold Medal'),
('points_silver', '70', 'Ranking points awarded for 2nd place / Silver Medal'),
('points_bronze', '40', 'Ranking points awarded for 3rd place / Bronze Medal'),
('points_participation', '10', 'Ranking points awarded for tournament participation'),
('annual_athlete_fee', '12000', 'Standard annual athlete affiliation fee in RWF'),
('annual_club_fee', '50000', 'Standard annual club affiliation fee in RWF');
