Medingen Product Page Application Documentation
This document provides a comprehensive overview and setup instructions for the Medingen product page, a full-stack application featuring a React frontend, a Flask API backend, and a MySQL database.

1. Application Overview
The Medingen Product Page application is designed to display detailed information about pharmaceutical products, including product descriptions, salt content, uses, side effects, FAQs, and user reviews. It also showcases a list of common medicines. The application enforces a basic login mechanism using JWT (JSON Web Tokens) to secure its API endpoints, ensuring that product data can only be accessed by authenticated users.

Key Features:
Dynamic Data Loading: All product information is fetched dynamically from the backend, preventing hardcoding in the frontend.

Modular Frontend: The React application is structured into reusable components for maintainability.

RESTful API: A Flask API serves data to the frontend through well-defined endpoints.

Authentication: JWT-based authentication secures access to data.

Relational Database: A normalized MySQL database stores all application data.

Responsive Design: The frontend is designed to be responsive across various screen sizes (mobile to 1366px width).

2. Architecture
The application follows a standard three-tier architecture:

Frontend (Client-side): Developed using React.js, responsible for the User Interface (UI) and user interaction. It consumes data from the Flask API.

Backend (Server-side): Built with Flask (Python), acting as the API layer. It handles HTTP requests, processes business logic, and interacts with the database. JWT is used for authentication.

Database (Data-tier): A MySQL relational database stores all the application's data, including product details, salt compositions, reviews, and user credentials.

graph TD
    A[User Browser] -->|HTTP Requests| B(React Frontend);
    B -->|API Calls (Authenticated)| C(Flask API Backend);
    C -->|SQL Queries| D(MySQL Database);
    D -->|Results| C;
    C -->|JSON Response| B;
    B -->|Render UI| A;

3. Setup Instructions
Follow these steps to set up and run the full-stack application on your local machine.

3.1. MySQL Database Setup
Install MySQL Server: If you don't have MySQL installed, download and install it from the official MySQL website (https://dev.mysql.com/downloads/mysql/).

Access MySQL: Open a MySQL client (e.g., MySQL Workbench, command-line client, or a similar tool).

Create Database and Tables:

Copy the SQL script provided in the mysql-schema immersive artifact.

Execute the script in your MySQL client. This will create a database named medingen_db and populate it with the necessary tables (users, products, salt_content, reviews) and sample data.

-- Create Database
CREATE DATABASE IF NOT EXISTS medingen_db;
USE medingen_db;

-- Table: users (Stores dummy user credentials for JWT authentication)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Table: products (Stores general product information, including the main product and common medicines)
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

-- Table: salt_content (Stores detailed salt content information for each product)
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

-- Table: reviews (Stores user reviews for products)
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

Configure User Credentials: The sample data includes a user with username: user and password: password. For a production environment, ensure you use strong, hashed passwords.

3.2. Flask API Backend Setup
Save the Code:

Create a file named app.py and paste the Flask API code from the flask-api-code immersive artifact into it.

Create requirements.txt:

In the same directory as app.py, create a file named requirements.txt and add the following content:

Flask==2.3.2
Flask-SQLAlchemy==3.0.3
PyMySQL==1.0.2
Flask-CORS==3.0.10
PyJWT==2.8.0
Werkzeug==2.3.7

Install Dependencies:

Open your terminal or command prompt.

Navigate to the directory where app.py and requirements.txt are saved.

Run the following command to install the required Python packages:

pip install -r requirements.txt

Configure Database Connection:

Open app.py and update the SQLALCHEMY_DATABASE_URI with your MySQL database credentials.

app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://<your_mysql_username>:<your_mysql_password>@localhost/medingen_db'

Replace <your_mysql_username> and <your_mysql_password> with your actual MySQL username and password.

Run the Flask Application:

In your terminal, from the same directory, run:

python app.py

The Flask API will start running, typically on http://localhost:5000. You should see output indicating that the development server has started. The database tables will be created if they don't already exist, and a dummy user will be added.

3.3. React Frontend Setup
Create React Project (if you haven't already):

If you don't have an existing React project, create one using Create React App:

npx create-react-app medingen-frontend
cd medingen-frontend

Save the Code:

Navigate to the src folder of your React project (medingen-frontend/src).

Create a file named App.js and paste the React code from the react-app-code immersive artifact into it.

Install Frontend Dependencies:

In the medingen-frontend directory (the root of your React project), install axios and styled-components:

npm install axios styled-components

Add Font Awesome (for Icons):

Open public/index.html in your React project.

Add the following line inside the <head> section to include Font Awesome icons (used in the header for search, cart, etc.):

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">

Verify index.js:

Ensure your src/index.js file correctly imports and renders the App component. It should look something like this:

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Ensure this path is correct

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

Run the React Development Server:

In your terminal, from the medingen-frontend directory, run:

npm start

The React application will open in your default web browser, usually at http://localhost:3000.

4. Key Components and Features
4.1. Frontend (React)
Component Structure: The application is broken down into logical and reusable React components:

App.js: The main application component, handling overall state (authentication, data loading) and routing (between login and main content).

Header: Displays the Medingen logo, navigation links, and authentication buttons.

ProductDetails: Renders the primary product's information with a tabbed interface for different sections (About, Uses, How to Use, Side Effects, etc.).

FAQSection: Parses and displays frequently asked questions.

CommonMedicines: Renders a grid of related "common medicines".

ReviewsSection: Displays user reviews for the main product.

Disclaimer: A static section with legal disclaimers.

Footer: Standard website footer.

LoginPage: A dedicated component for user authentication.

State Management: React's useState and useContext (via AuthContext) are used for managing local component state and global authentication state, respectively.

Asynchronous Data Loading: useEffect and axios are used to make asynchronous API calls to fetch data from the Flask backend when the component mounts or authentication state changes. Loading and error states are handled for a better user experience.

Styling: Primarily uses inline styles and styled-components' createGlobalStyle for a clear separation of concerns, simulating plain CSS for components and global styles. Responsive CSS is included using media queries.

4.2. Backend (Flask API)
RESTful Endpoints:

POST /api/login: Authenticates a user with username and password, returning a JWT token upon success.

GET /api/products: (Requires JWT) Retrieves a list of all products (main and common medicines).

GET /api/products/<int:product_id>: (Requires JWT) Retrieves detailed information for a specific product.

GET /api/salt_content/<int:product_id>: (Requires JWT) Fetches salt composition details for a given product.

GET /api/reviews/<int:product_id>: (Requires JWT) Retrieves reviews for a specific product.

GET /api/descriptions/<int:product_id>: (Requires JWT) Provides detailed textual descriptions (about, uses, etc.) for a product.

Authentication Mechanism: Implements a JWT-based authentication system.

Users log in by sending their credentials to /api/login.

Upon successful login, a JWT token is generated with a 1-hour expiry and returned to the client.

Subsequent API requests to protected endpoints must include this token in the x-access-token header.

A @jwt_required decorator ensures that only requests with a valid token can access protected routes.

Database Interaction: Uses Flask-SQLAlchemy, an ORM (Object Relational Mapper), to interact with the MySQL database. This abstracts raw SQL queries, allowing interaction with the database using Python objects.

Password Hashing: Passwords for users are hashed using werkzeug.security before being stored in the database for security.

4.3. Database (MySQL)
Schema Design: The database schema is designed with multiple tables to store different entities, adhering to normalization principles to minimize data redundancy.

users: Stores user credentials (id, username, password). Passwords are hashed.

products: Contains general information about each medicine (id, name, category, price, image_url, type, various textual descriptions like about_product, uses_of_product, faq, etc.).

salt_content: Stores specific details about the salt composition of products, linked to the products table by product_id.

reviews: Holds user reviews for products, linked to the products table by product_id.

Normalization: Tables are designed to be in at least Third Normal Form (3NF) to ensure data integrity and reduce anomalies. For example, product details, salt content, and reviews are in separate tables, linked by foreign keys.

5. Authentication and Usage
5.1. Login Credentials
To log in and access the product data, use the following dummy credentials:

Username: user

Password: password

5.2. Usage Flow
Ensure MySQL, Flask API, and React development servers are all running.

Open your browser to http://localhost:3000 (or wherever your React app is hosted).

You will be presented with a login page.

Enter the dummy username and password (user/password) and click "Login".

Upon successful login, the application will fetch product data from the Flask API and display the main product page.

You can navigate through the different tabs on the product details section to view various information.

Click "Logout" in the header to return to the login page.
