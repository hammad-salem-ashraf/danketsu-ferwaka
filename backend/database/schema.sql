-- ==========================================================
-- RWANDA KARATE FEDERATION (FERWAKA) DATABASE SCHEMA
-- Relational MySQL Schema with 28 Normalized Tables
-- ==========================================================

CREATE DATABASE IF NOT EXISTS ferwaka_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ferwaka_db;

-- 1. Roles Table
CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Permissions Table
CREATE TABLE IF NOT EXISTS permissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    module VARCHAR(50) NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Role Permissions Mapping
CREATE TABLE IF NOT EXISTS role_permissions (
    role_id INT NOT NULL,
    permission_id INT NOT NULL,
    PRIMARY KEY (role_id, permission_id),
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    role_id INT NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    phone VARCHAR(30),
    avatar_url VARCHAR(255),
    status ENUM('active', 'inactive', 'pending', 'suspended') DEFAULT 'active',
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret VARCHAR(100),
    email_verified_at TIMESTAMP NULL,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id)
) ENGINE=InnoDB;
CREATE INDEX idx_users_email ON users(email);

-- 5. Clubs Table
CREATE TABLE IF NOT EXISTS clubs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL UNIQUE,
    province VARCHAR(50) NOT NULL,
    district VARCHAR(50) NOT NULL,
    city VARCHAR(50) NOT NULL,
    head_coach VARCHAR(100),
    contact_email VARCHAR(150),
    contact_phone VARCHAR(30),
    logo_url VARCHAR(255),
    founded_year INT,
    training_schedule TEXT,
    description TEXT,
    status ENUM('active', 'suspended', 'pending') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;
CREATE INDEX idx_clubs_province ON clubs(province);

-- 6. Belt Levels Table
CREATE TABLE IF NOT EXISTS belt_levels (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    rank_order INT NOT NULL,
    color_code VARCHAR(30),
    minimum_months INT DEFAULT 3,
    requirements TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 7. Coaches Table
CREATE TABLE IF NOT EXISTS coaches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    club_id INT NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    photo_url VARCHAR(255),
    certification_level ENUM('Level 1', 'Level 2', 'Level 3', 'National', 'International') NOT NULL,
    specialization ENUM('Kata', 'Kumite', 'Kata & Kumite') NOT NULL,
    experience_years INT DEFAULT 1,
    contact_email VARCHAR(150),
    contact_phone VARCHAR(30),
    license_number VARCHAR(50) UNIQUE,
    certification_expiry DATE NOT NULL,
    status ENUM('Active', 'Renewal due', 'Suspended') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 8. Athletes Table
CREATE TABLE IF NOT EXISTS athletes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    club_id INT NOT NULL,
    coach_id INT NULL,
    belt_level_id INT NOT NULL,
    federation_id VARCHAR(50) NOT NULL UNIQUE, -- e.g. RWF-KRT-2026-0001
    slug VARCHAR(150) NOT NULL UNIQUE,
    first_name VARCHAR(80) NOT NULL,
    middle_name VARCHAR(80),
    last_name VARCHAR(80) NOT NULL,
    gender ENUM('Male', 'Female') NOT NULL,
    date_of_birth DATE NOT NULL,
    national_id VARCHAR(50),
    phone VARCHAR(30),
    email VARCHAR(150),
    photo_url VARCHAR(255),
    province VARCHAR(50) NOT NULL,
    district VARCHAR(50) NOT NULL,
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(30),
    medical_notes TEXT,
    discipline ENUM('Kumite', 'Kata', 'Kumite & Kata') NOT NULL,
    weight_category VARCHAR(30),
    age_category ENUM('Children', 'Cadet', 'Junior', 'U21', 'Senior') NOT NULL,
    ranking_points INT DEFAULT 0,
    status ENUM('active', 'inactive', 'pending', 'suspended') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE,
    FOREIGN KEY (coach_id) REFERENCES coaches(id) ON DELETE SET NULL,
    FOREIGN KEY (belt_level_id) REFERENCES belt_levels(id)
) ENGINE=InnoDB;
CREATE INDEX idx_athletes_fed_id ON athletes(federation_id);
CREATE INDEX idx_athletes_province ON athletes(province);
CREATE INDEX idx_athletes_club ON athletes(club_id);

-- 9. Officials & Referees Table
CREATE TABLE IF NOT EXISTS officials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    full_name VARCHAR(150) NOT NULL,
    photo_url VARCHAR(255),
    category ENUM('International Referee', 'National Referee', 'Judge', 'Technical Official', 'Competition Manager', 'Medical Official') NOT NULL,
    license_number VARCHAR(50) NOT NULL UNIQUE,
    experience_years INT DEFAULT 1,
    certification_expiry DATE NOT NULL,
    contact_email VARCHAR(150),
    contact_phone VARCHAR(30),
    status ENUM('Active', 'Renewal due', 'Suspended') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 10. Competitions Table
CREATE TABLE IF NOT EXISTS competitions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(150) NOT NULL UNIQUE,
    name VARCHAR(200) NOT NULL,
    type ENUM('National Championship', 'Provincial Championship', 'Club Championship', 'Youth Championship', 'Open Tournament', 'International Tournament') NOT NULL,
    venue VARCHAR(150) NOT NULL,
    city VARCHAR(80) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    registration_deadline DATE NOT NULL,
    registration_fee DECIMAL(10, 2) DEFAULT 0.00,
    currency VARCHAR(10) DEFAULT 'RWF',
    disciplines VARCHAR(100) NOT NULL,
    categories VARCHAR(200) NOT NULL,
    max_athletes INT DEFAULT 500,
    rules_document_url VARCHAR(255),
    summary TEXT,
    status ENUM('Upcoming', 'Registration open', 'Registration closed', 'In Progress', 'Completed') DEFAULT 'Registration open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;
CREATE INDEX idx_competitions_date ON competitions(start_date);

-- 11. Competition Categories Table
CREATE TABLE IF NOT EXISTS competition_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    competition_id INT NOT NULL,
    discipline ENUM('Kumite', 'Kata') NOT NULL,
    gender ENUM('Male', 'Female', 'Mixed') NOT NULL,
    age_category ENUM('U10', 'U12', 'Cadet', 'Junior', 'U21', 'Senior') NOT NULL,
    weight_division VARCHAR(30) DEFAULT 'Open',
    max_entries INT DEFAULT 64,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (competition_id) REFERENCES competitions(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 12. Competition Registrations Table
CREATE TABLE IF NOT EXISTS competition_registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    registration_code VARCHAR(50) NOT NULL UNIQUE,
    competition_id INT NOT NULL,
    category_id INT NOT NULL,
    athlete_id INT NOT NULL,
    club_id INT NOT NULL,
    registered_by_user_id INT NULL,
    entry_fee DECIMAL(10, 2) NOT NULL,
    payment_status ENUM('Pending', 'Paid', 'Waived', 'Refunded') DEFAULT 'Pending',
    status ENUM('Pending', 'Confirmed', 'Rejected', 'Cancelled') DEFAULT 'Confirmed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (competition_id) REFERENCES competitions(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES competition_categories(id) ON DELETE CASCADE,
    FOREIGN KEY (athlete_id) REFERENCES athletes(id) ON DELETE CASCADE,
    FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE,
    FOREIGN KEY (registered_by_user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 13. Tournament Matches (Draw System & Live Tatami)
CREATE TABLE IF NOT EXISTS matches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    competition_id INT NOT NULL,
    category_id INT NOT NULL,
    tatami_number INT DEFAULT 1,
    match_number INT NOT NULL,
    round_name ENUM('Round of 16', 'Quarter Final', 'Semi Final', 'Repechage', 'Bronze Match', 'Final') NOT NULL,
    athlete_a_id INT NULL,
    athlete_b_id INT NULL,
    athlete_a_score INT DEFAULT 0,
    athlete_b_score INT DEFAULT 0,
    winner_id INT NULL,
    status ENUM('Upcoming', 'Live', 'Completed', 'Walkover') DEFAULT 'Upcoming',
    scheduled_time DATETIME NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (competition_id) REFERENCES competitions(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES competition_categories(id) ON DELETE CASCADE,
    FOREIGN KEY (athlete_a_id) REFERENCES athletes(id) ON DELETE SET NULL,
    FOREIGN KEY (athlete_b_id) REFERENCES athletes(id) ON DELETE SET NULL,
    FOREIGN KEY (winner_id) REFERENCES athletes(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 14. National Rankings Table
CREATE TABLE IF NOT EXISTS rankings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    year INT NOT NULL,
    athlete_id INT NOT NULL,
    discipline VARCHAR(50) NOT NULL,
    weight_category VARCHAR(30) DEFAULT 'Open',
    points INT DEFAULT 0,
    gold_count INT DEFAULT 0,
    silver_count INT DEFAULT 0,
    bronze_count INT DEFAULT 0,
    current_rank INT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (athlete_id) REFERENCES athletes(id) ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE INDEX idx_rankings_year ON rankings(year, discipline);

-- 15. Belt Grading Examinations Table
CREATE TABLE IF NOT EXISTS grading_examinations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    examination_date DATE NOT NULL,
    venue VARCHAR(150) NOT NULL,
    city VARCHAR(80) NOT NULL,
    examiner_name VARCHAR(150) NOT NULL,
    max_candidates INT DEFAULT 50,
    fee DECIMAL(10, 2) DEFAULT 0.00,
    status ENUM('Scheduled', 'In Progress', 'Completed', 'Cancelled') DEFAULT 'Scheduled',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 16. Grading Candidate Records Table
CREATE TABLE IF NOT EXISTS grading_candidates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    examination_id INT NOT NULL,
    athlete_id INT NOT NULL,
    current_belt_id INT NOT NULL,
    target_belt_id INT NOT NULL,
    theory_score DECIMAL(5,2),
    practical_score DECIMAL(5,2),
    result ENUM('Passed', 'Failed', 'Pending') DEFAULT 'Pending',
    examiner_comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (examination_id) REFERENCES grading_examinations(id) ON DELETE CASCADE,
    FOREIGN KEY (athlete_id) REFERENCES athletes(id) ON DELETE CASCADE,
    FOREIGN KEY (current_belt_id) REFERENCES belt_levels(id),
    FOREIGN KEY (target_belt_id) REFERENCES belt_levels(id)
) ENGINE=InnoDB;

-- 17. Certificates Table
CREATE TABLE IF NOT EXISTS certificates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    certificate_code VARCHAR(60) NOT NULL UNIQUE, -- e.g. RWF-CERT-GRD-2026-0089
    type ENUM('Athlete Registration', 'Membership', 'Belt Grading', 'Competition Participation', 'Competition Achievement', 'Coach Certification', 'Referee Certification') NOT NULL,
    recipient_name VARCHAR(150) NOT NULL,
    athlete_id INT NULL,
    coach_id INT NULL,
    official_id INT NULL,
    title VARCHAR(200) NOT NULL,
    achievement VARCHAR(255) NOT NULL,
    issue_date DATE NOT NULL,
    qr_code_data VARCHAR(255) NOT NULL,
    signature_primary VARCHAR(100) DEFAULT 'Federation President',
    signature_secondary VARCHAR(100) DEFAULT 'Technical Director',
    file_path VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (athlete_id) REFERENCES athletes(id) ON DELETE SET NULL,
    FOREIGN KEY (coach_id) REFERENCES coaches(id) ON DELETE SET NULL,
    FOREIGN KEY (official_id) REFERENCES officials(id) ON DELETE SET NULL
) ENGINE=InnoDB;
CREATE INDEX idx_certificates_code ON certificates(certificate_code);

-- 18. Memberships Table
CREATE TABLE IF NOT EXISTS memberships (
    id INT AUTO_INCREMENT PRIMARY KEY,
    membership_number VARCHAR(50) NOT NULL UNIQUE,
    user_id INT NULL,
    club_id INT NULL,
    athlete_id INT NULL,
    type ENUM('Athlete', 'Coach', 'Referee', 'Official', 'Club', 'Administrator') NOT NULL,
    start_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    status ENUM('Active', 'Expired', 'Pending', 'Suspended') DEFAULT 'Active',
    payment_status ENUM('Paid', 'Pending', 'Overdue') DEFAULT 'Paid',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE,
    FOREIGN KEY (athlete_id) REFERENCES athletes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 19. Payments & Invoices Table
CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    transaction_id VARCHAR(100) NOT NULL UNIQUE,
    invoice_number VARCHAR(60) NOT NULL UNIQUE,
    user_id INT NULL,
    club_id INT NULL,
    purpose VARCHAR(200) NOT NULL, -- Membership, Competition Entry, Belt Grading
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'RWF',
    payment_method ENUM('Mobile Money', 'Bank Transfer', 'Card', 'Cash/Office') NOT NULL,
    payment_provider VARCHAR(50) DEFAULT 'MTN Mobile Money',
    status ENUM('Pending', 'Successful', 'Failed', 'Refunded') DEFAULT 'Successful',
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    receipt_url VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE SET NULL
) ENGINE=InnoDB;
CREATE INDEX idx_payments_tx ON payments(transaction_id);

-- 20. News Articles Table
CREATE TABLE IF NOT EXISTS news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(180) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    category ENUM('National News', 'Competitions', 'Athletes', 'Clubs', 'Training', 'International', 'Announcements') NOT NULL,
    author VARCHAR(100) DEFAULT 'FERWAKA Media',
    featured_image VARCHAR(255),
    excerpt TEXT,
    body LONGTEXT NOT NULL,
    published_date DATE NOT NULL,
    views_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 21. Events Table
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    type ENUM('Competition', 'Training Camp', 'Coach Seminar', 'Referee Seminar', 'Belt Examination', 'AGM', 'International Event') NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NULL,
    city VARCHAR(80) NOT NULL,
    venue VARCHAR(150),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 22. Gallery Media Table
CREATE TABLE IF NOT EXISTS gallery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category ENUM('Competitions', 'Training', 'Awards', 'International') NOT NULL,
    year INT NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    caption VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 23. Documents Table
CREATE TABLE IF NOT EXISTS documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    category ENUM('Rules & Regulations', 'Competition Rules', 'Registration Forms', 'Policies', 'Annual Reports', 'Strategic Plans', 'Circulars', 'Competition Results', 'Coach Documents', 'Referee Documents') NOT NULL,
    file_url VARCHAR(255) NOT NULL,
    file_size VARCHAR(30),
    download_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 24. Audit Logs Table
CREATE TABLE IF NOT EXISTS audit_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    user_name VARCHAR(150) NOT NULL,
    action VARCHAR(100) NOT NULL,
    module VARCHAR(50) NOT NULL,
    record_id VARCHAR(50),
    ip_address VARCHAR(45),
    status ENUM('Success', 'Warning', 'Failed') DEFAULT 'Success',
    details TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;
CREATE INDEX idx_audit_created ON audit_logs(created_at);

-- 25. Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    channel ENUM('Website', 'Email', 'SMS') DEFAULT 'Website',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 26. System Settings Table
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value TEXT NOT NULL,
    description VARCHAR(255),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;
