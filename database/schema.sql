CREATE DATABASE IF NOT EXISTS katiopa_pilot CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE katiopa_pilot;

CREATE TABLE IF NOT EXISTS companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(180) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  country VARCHAR(80) NOT NULL DEFAULT 'Burkina Faso',
  city VARCHAR(100),
  sector VARCHAR(120) NOT NULL,
  overview_en TEXT,
  overview_fr TEXT,
  production_capacity VARCHAR(160),
  certifications VARCHAR(255),
  logo VARCHAR(255) DEFAULT 'assets/img/trade/1.png',
  status ENUM('draft','submitted','under_review','approved','published','archived') DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT NOT NULL,
  title_en VARCHAR(180) NOT NULL,
  title_fr VARCHAR(180) NOT NULL,
  category VARCHAR(120) NOT NULL,
  specs_en TEXT,
  specs_fr TEXT,
  packaging VARCHAR(255),
  image VARCHAR(255),
  status ENUM('draft','under_review','approved','published','archived') DEFAULT 'published',
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS support_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_name VARCHAR(180) NOT NULL,
  country VARCHAR(80) NOT NULL,
  sector VARCHAR(120) NOT NULL,
  service_areas JSON NOT NULL,
  contact_name VARCHAR(120) NOT NULL,
  contact_email VARCHAR(160) NOT NULL,
  contact_phone VARCHAR(60),
  message TEXT,
  status ENUM('submitted','under_review','assigned','responded','closed') DEFAULT 'submitted',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS trade_enquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  enquiry_type ENUM('product','company','investment') DEFAULT 'product',
  target_name VARCHAR(180) NOT NULL,
  buyer_name VARCHAR(120) NOT NULL,
  buyer_company VARCHAR(160),
  buyer_country VARCHAR(80),
  buyer_email VARCHAR(160) NOT NULL,
  quantity_or_budget VARCHAR(120),
  message TEXT NOT NULL,
  status ENUM('new','verified','routed','closed') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS supplier_applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_name VARCHAR(180) NOT NULL,
  country VARCHAR(80) NOT NULL,
  sector VARCHAR(120) NOT NULL,
  products_summary TEXT,
  capacity VARCHAR(160),
  contact_name VARCHAR(120) NOT NULL,
  contact_email VARCHAR(160) NOT NULL,
  contact_phone VARCHAR(60),
  status ENUM('submitted','under_review','approved','rejected','archived') DEFAULT 'submitted',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO companies (id, slug, name, country, city, sector, overview_en, overview_fr, production_capacity, certifications, logo, status)
VALUES
(1, 'faso-bio-karite', 'Faso Bio Karité SARL', 'Burkina Faso', 'Bobo-Dioulasso', 'Cosmetics & Shea Processing',
 'Women-led organic shea butter and cold-pressed botanical oil processor supplying European and regional cosmetic formulators.',
 'Unité de transformation de beurre de karité biologique et d''huiles végétales pressées à froid avec traçabilité complète.',
 '180 Metric Tons / Year', 'ECOCERT Organic • Fair for Life • ISO 22716', 'assets/img/trade/1.png', 'published'),
(2, 'kadiogo-agro-exports', 'Kadiogo Agro-Transformation SA', 'Burkina Faso', 'Ouagadougou', 'Agro-Processing & Dried Fruits',
 'Solar-hybrid dehydration facility producing export-grade Amélie and Brooks dried mango slices and natural ingredients.',
 'Unité moderne de déshydratation produisant des tranches de mangue séchée et des produits agroalimentaires d''exportation.',
 '240 Metric Tons / Year', 'HACCP • GlobalG.A.P • Organic EU', 'assets/img/trade/2.png', 'published')
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO products (id, company_id, title_en, title_fr, category, specs_en, specs_fr, packaging, image, status)
VALUES
(101, 1, 'Unrefined Grade-A Organic Shea Butter', 'Beurre de Karité Biologique Brut Grade A', 'Cosmetics & Natural Ingredients',
 'FFA < 1.2%, Moisture < 0.05%, Peroxide Value < 3.5 meq/kg.', 'Acidité libre < 1,2%, Humidité < 0,05%.',
 '25 kg Export Carton / 200 kg Drum', 'assets/img/trade/1.png', 'published'),
(102, 2, 'Organic Dried Mango Slices (Amélie Variety)', 'Tranches de Mangue Séchée Biologique (Variété Amélie)', 'Food & Beverage',
 '100% natural, no added sugar or sulfites. Moisture 11–13%.', '100% naturel, sans sucre ajouté ni sulfites. Humidité 11–13%.',
 '5 kg Vacuum Pouches (4x5kg Master Box)', 'assets/img/trade/2.png', 'published')
ON DUPLICATE KEY UPDATE title_en = VALUES(title_en);