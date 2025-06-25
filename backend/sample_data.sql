-- Create Database
CREATE DATABASE IF NOT EXISTS medingen_db;
USE medingen_db;

-- Table: users
-- Stores dummy user credentials for JWT authentication.
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Table: products
-- Stores general product information, including the main product and common medicines.
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(255),
    price DECIMAL(10, 2),
    image_url VARCHAR(255),
    type ENUM('main', 'common') NOT NULL DEFAULT 'common', -- 'main' for the primary product shown, 'common' for others
    about_product TEXT,
    uses_of_product TEXT,
    how_to_use TEXT,
    how_it_works TEXT,
    side_effects TEXT,
    drug_interactions TEXT,
    safety_advice TEXT,
    expert_advice TEXT,
    faq TEXT
);

-- Table: salt_content
-- Stores detailed salt content information for each product.
CREATE TABLE IF NOT EXISTS salt_content (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    salt_name VARCHAR(255) NOT NULL,
    composition VARCHAR(255),
    packaging VARCHAR(255),
    price DECIMAL(10, 2),
    manufacturer VARCHAR(255),
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Table: reviews
-- Stores user reviews for products.
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    author VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insert Sample Data into users table
INSERT INTO users (username, password) VALUES
('user', 'password'); -- In a real app, hash passwords!

-- Insert Sample Data into products table
INSERT INTO products (id, name, category, price, image_url, type, about_product, uses_of_product, how_to_use, how_it_works, side_effects, drug_interactions, safety_advice, expert_advice, faq) VALUES
(1, 'UDILIV 300MG TABLET 15''S', 'Tablet', 345.00, 'https://placehold.co/100x100/ADD8E6/000000?text=Tablet', 'main',
'UDILIV 300MG TABLET 15\'S contains Ursodeoxycholic Acid, which belongs to the group of medicines called Hepatoprotectives. It is used to dissolve gallstones and treat primary biliary cirrhosis (PBC). Gallstones are hardened deposits of digestive fluid that can form in your gallbladder. PBC is a chronic liver disease that slowly damages the bile ducts in the liver.',
'Uses of UDILIV 300MG TABLET 15\'S: To dissolve gallstones. To treat primary biliary cirrhosis (PBC).',
'Always take UDILIV 300MG TABLET 15\'S as directed by your physician. It should be taken with or after meals. Your physician will decide the correct dose and duration of UDILIV 300MG TABLET 15\'S for you depending on your age, body weight, and disease condition. Do not stop taking this medicine unless your physician advises you to stop.',
'How UDILIV 300MG TABLET 15\'S Works: UDILIV 300MG TABLET 15\'S works by decreasing the amount of cholesterol in the blood and dissolving cholesterol-based gallstones. It also improves bile flow and prevents bile duct damage in primary biliary cirrhosis (PBC).',
'Side Effects of UDILIV 300MG TABLET 15\'S: The most common side effects of UDILIV 300MG TABLET 15\'S are abdominal pain, diarrhea, nausea, vomiting, and skin rash.',
'Drug Interactions: Inform your physician if you are taking any of the following medicines before taking UDILIV 300MG TABLET 15\'S: Cholestyramine, Colestipol (used to lower cholesterol), Oral contraceptives (birth control pills), Antacids (used to treat indigestion), Ciprofloxacin (an antibiotic), Cyclosporine (used to prevent organ rejection), Nitrendipine (used to treat high blood pressure).',
'Safety Advice: Alcohol: Consult your doctor. Pregnancy: Consult your doctor. Breastfeeding: Consult your doctor. Driving and Using Machines: Consult your doctor.',
'Expert Advice: Take this medicine exactly as prescribed by your doctor. Do not exceed the recommended dose. Avoid alcohol consumption during treatment. Store at room temperature away from light and moisture.',
'Frequently asked questions for Paracetamol:\nQ: What is Paracetamol used for?\nA: Paracetamol is used to relieve pain and reduce fever. It is commonly used for headaches, muscle aches, arthritis, backache, toothaches, colds, and fevers.\n\nQ: How does Paracetamol work?\nA: Paracetamol works by inhibiting the production of certain chemical messengers in the brain called prostaglandins, which are responsible for pain and fever.\n\nQ: What are the side effects of Paracetamol?\nA: When taken as directed, Paracetamol has few side effects. However, at high doses, it can cause liver damage. Other side effects may include nausea, stomach pain, loss of appetite, dark urine, or yellowing of the skin or eyes.\n\nQ: Can Paracetamol be taken with other medicines?\nA: It is important to consult your doctor or pharmacist before taking Paracetamol with other medicines, especially if you are taking blood thinners or other medications that affect the liver.\n\nQ: Is Paracetamol safe for pregnant or breastfeeding women?\nA: Paracetamol is generally considered safe for pregnant and breastfeeding women when taken at recommended doses. However, it is always best to consult a healthcare professional before taking any medication during pregnancy or breastfeeding.\n\nQ: What should I do if I miss a dose?\nA: If you miss a dose, take it as soon as you remember. If it is almost time for your next dose, skip the missed dose and continue with your regular dosing schedule. Do not take a double dose to make up for a missed one.'
),
(2, 'Dolo 650 mg', 'Tablet', 39.24, 'https://placehold.co/100x100/87CEFA/000000?text=Dolo', 'common',
'Dolo 650 mg is a widely used pain reliever and fever reducer.',
'Uses: Headache, fever, body aches.',
'How to use: Take with water.',
'How it works: Inhibits prostaglandins.',
'Side effects: Liver damage (high dose).',
'Drug interactions: Blood thinners.',
'Safety advice: Consult doctor if pregnant.',
'Expert advice: Do not exceed dose.',
'FAQ: Common FAQs for Dolo 650.'
),
(3, 'Dolo 650 mg', 'Tablet', 39.24, 'https://placehold.co/100x100/87CEFA/000000?text=Dolo', 'common',
'Dolo 650 mg is a widely used pain reliever and fever reducer.',
'Uses: Headache, fever, body aches.',
'How to use: Take with water.',
'How it works: Inhibits prostaglandins.',
'Side effects: Liver damage (high dose).',
'Drug interactions: Blood thinners.',
'Safety advice: Consult doctor if pregnant.',
'Expert advice: Do not exceed dose.',
'FAQ: Common FAQs for Dolo 650.'
),
(4, 'Dolo 650 mg', 'Tablet', 39.24, 'https://placehold.co/100x100/87CEFA/000000?text=Dolo', 'common',
'Dolo 650 mg is a widely used pain reliever and fever reducer.',
'Uses: Headache, fever, body aches.',
'How to use: Take with water.',
'How it works: Inhibits prostaglandins.',
'Side effects: Liver damage (high dose).',
'Drug interactions: Blood thinners.',
'Safety advice: Consult doctor if pregnant.',
'Expert advice: Do not exceed dose.',
'FAQ: Common FAQs for Dolo 650.'
),
(5, 'Dolo 650 mg', 'Tablet', 39.24, 'https://placehold.co/100x100/87CEFA/000000?text=Dolo', 'common',
'Dolo 650 mg is a widely used pain reliever and fever reducer.',
'Uses: Headache, fever, body aches.',
'How to use: Take with water.',
'How it works: Inhibits prostaglandins.',
'Side effects: Liver damage (high dose).',
'Drug interactions: Blood thinners.',
'Safety advice: Consult doctor if pregnant.',
'Expert advice: Do not exceed dose.',
'FAQ: Common FAQs for Dolo 650.'
);


-- Insert Sample Data into salt_content table (for product_id = 1, UDILIV 300MG TABLET 15'S)
INSERT INTO salt_content (product_id, salt_name, composition, packaging, price, manufacturer) VALUES
(1, 'Ursodeoxycholic Acid', '300mg', '15 Tablets in 1 Strip', 345.00, 'Mankind Pharma Ltd');

-- Insert Sample Data into reviews table
INSERT INTO reviews (product_id, rating, comment, author) VALUES
(1, 5, 'The medicine is good, it is bit costly when compared with the exact generic medicine', 'A.B.'),
(1, 4, 'The medicine is good, it is bit costly when compared with the exact generic medicine', 'C.D.'),
(1, 5, 'The medicine is good, it is bit costly when compared with the exact generic medicine', 'E.F.'),
(2, 5, 'Great for fever and pain relief.', 'G.H.'),
(2, 4, 'Effective, but takes a while to kick in.', 'I.J.');
