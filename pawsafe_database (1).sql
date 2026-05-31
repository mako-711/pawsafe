-- =============================================
-- PawSafe — Stray Animal Rescue Tracker
-- Database Script — Exact copy of MySQL database
-- Course: BSSE | June 2026
-- =============================================

CREATE DATABASE IF NOT EXISTS pawsafe;
USE pawsafe;

-- =========================
-- USERS
-- =========================
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    role ENUM('Admin','User') DEFAULT 'User',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- SPECIES
-- =========================
CREATE TABLE species (
    species_id INT AUTO_INCREMENT PRIMARY KEY,
    species_name VARCHAR(50) NOT NULL UNIQUE
);

-- =========================
-- LOCATIONS
-- =========================
CREATE TABLE locations (
    location_id INT AUTO_INCREMENT PRIMARY KEY,
    area VARCHAR(100) NOT NULL,
    city VARCHAR(50) NOT NULL,
    latitude DECIMAL(10,6),
    longitude DECIMAL(10,6)
);

-- =========================
-- RESCUERS
-- =========================
CREATE TABLE rescuers (
    rescuer_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    area VARCHAR(100),
    status ENUM('Active','Inactive') DEFAULT 'Active'
);

-- =========================
-- ANIMALS
-- =========================
CREATE TABLE animals (
    animal_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    species_id INT,
    breed VARCHAR(100),
    age VARCHAR(50),
    gender ENUM('Male','Female','Unknown'),
    status ENUM('Rescued','In Shelter','Adopted','Deceased'),
    microchip_number VARCHAR(100),
    FOREIGN KEY (species_id) REFERENCES species(species_id)
);

-- =========================
-- INCIDENTS
-- =========================
CREATE TABLE incidents (
    incident_id INT AUTO_INCREMENT PRIMARY KEY,
    animal_id INT,
    rescuer_id INT,
    location_id INT,
    incident_date DATE,
    animal_condition ENUM('Stable','Injured','Critical','Healthy'),
    FOREIGN KEY (animal_id) REFERENCES animals(animal_id),
    FOREIGN KEY (rescuer_id) REFERENCES rescuers(rescuer_id),
    FOREIGN KEY (location_id) REFERENCES locations(location_id)
);

-- =========================
-- HEALTH RECORDS
-- =========================
CREATE TABLE health_records (
    record_id INT AUTO_INCREMENT PRIMARY KEY,
    animal_id INT,
    diagnosis VARCHAR(255),
    treatment VARCHAR(255),
    vet_name VARCHAR(100),
    record_date DATE,
    status ENUM('Ongoing','Recovered','Critical'),
    FOREIGN KEY (animal_id) REFERENCES animals(animal_id)
);

-- =========================
-- VACCINATIONS
-- =========================
CREATE TABLE vaccinations (
    vacc_id INT AUTO_INCREMENT PRIMARY KEY,
    animal_id INT,
    vaccine_name VARCHAR(100),
    date_given DATE,
    next_due DATE,
    vet_name VARCHAR(100),
    FOREIGN KEY (animal_id) REFERENCES animals(animal_id)
);

-- =========================
-- SHELTERS
-- =========================
CREATE TABLE shelters (
    shelter_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    city VARCHAR(50),
    capacity INT,
    current_count INT,
    contact VARCHAR(20)
);

-- =========================
-- KENNELS
-- =========================
CREATE TABLE kennels (
    kennel_id INT AUTO_INCREMENT PRIMARY KEY,
    shelter_id INT,
    kennel_number VARCHAR(50),
    size VARCHAR(50),
    status ENUM('Occupied','Vacant','Under Maintenance'),
    FOREIGN KEY (shelter_id) REFERENCES shelters(shelter_id)
);

-- =========================
-- ADOPTERS
-- =========================
CREATE TABLE adopters (
    adopter_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    city VARCHAR(50),
    status ENUM('Approved','Pending','Rejected')
);

-- =========================
-- ADOPTIONS
-- =========================
CREATE TABLE adoptions (
    adoption_id INT AUTO_INCREMENT PRIMARY KEY,
    animal_id INT,
    adopter_id INT,
    adoption_date DATE,
    status ENUM('Pending','Completed','Cancelled'),
    FOREIGN KEY (animal_id) REFERENCES animals(animal_id),
    FOREIGN KEY (adopter_id) REFERENCES adopters(adopter_id)
);

-- =========================
-- FOLLOWUPS
-- =========================
CREATE TABLE followups (
    followup_id INT AUTO_INCREMENT PRIMARY KEY,
    adoption_id INT,
    followup_date DATE,
    outcome VARCHAR(255),
    notes TEXT,
    FOREIGN KEY (adoption_id) REFERENCES adoptions(adoption_id)
);

-- =========================
-- EMERGENCIES
-- =========================
CREATE TABLE emergencies (
    emergency_id INT AUTO_INCREMENT PRIMARY KEY,
    reported_by INT,
    animal_description TEXT,
    location_id INT,
    priority ENUM('Low','Medium','High','Critical'),
    status ENUM('Pending','Dispatched','Resolved'),
    report_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reported_by) REFERENCES users(user_id),
    FOREIGN KEY (location_id) REFERENCES locations(location_id)
);

-- =========================
-- LOST & FOUND
-- =========================
CREATE TABLE lost_found (
    post_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    pet_name VARCHAR(100),
    species VARCHAR(50),
    type ENUM('Lost','Found'),
    description TEXT,
    location VARCHAR(100),
    status ENUM('Pending','Approved','Reunited'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

-- =========================
-- REVIEWS
-- =========================
CREATE TABLE reviews (
    review_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

-- =============================================
-- SAMPLE DATA
-- =============================================

INSERT INTO species (species_name) VALUES
('Dog'), ('Cat'), ('Bird'), ('Rabbit');

INSERT INTO users (full_name, email, password, role) VALUES
('Admin', 'admin@pawsafe.com', '1419', 'Admin'),
('Mehek', 'mehek@gmail.com', '123456', 'User');

INSERT INTO locations (area, city, latitude, longitude) VALUES
('Ring Road', 'Peshawar', 34.012000, 71.582000),
('University Road', 'Peshawar', 34.018000, 71.546000),
('Hayatabad Ph5', 'Peshawar', 33.998000, 71.495000),
('Saddar Bazar', 'Peshawar', 34.004000, 71.564000),
('Gulbahar', 'Peshawar', 34.027000, 71.554000);

INSERT INTO rescuers (full_name, phone, area, status) VALUES
('Ali Hassan', '0312-1234567', 'Hayatabad', 'Active'),
('Sara Khan', '0300-7654321', 'University Road', 'Active'),
('Usman Baig', '0333-9876543', 'Saddar', 'Active'),
('Zara Malik', '0345-1122334', 'Gulbahar', 'Inactive');

INSERT INTO animals (name, species_id, breed, age, gender, status, microchip_number) VALUES
('Max', 1, 'Labrador', '3 years', 'Male', 'In Shelter', 'MC-1001'),
('Luna', 2, 'Persian', '2 years', 'Female', 'Adopted', 'MC-1002'),
('Bruno', 1, 'German Shepherd', '5 years', 'Male', 'Rescued', 'MC-1003'),
('Charlie', 1, 'Beagle', '2 years', 'Male', 'In Shelter', 'MC-1004');

INSERT INTO shelters (name, city, capacity, current_count, contact) VALUES
('PawSafe Central', 'Peshawar', 60, 38, '0312-0001111'),
('Hope Haven', 'Mardan', 40, 22, '0300-2223333');

INSERT INTO adopters (name, email, phone, city, status) VALUES
('Hina Qureshi', 'hina@mail.com', '0312-1111111', 'Peshawar', 'Approved'),
('Tariq Shah', 'tariq@mail.com', '0300-2222222', 'Mardan', 'Approved');

INSERT INTO lost_found (user_id, pet_name, species, type, description, location, status) VALUES
(2, 'Simba', 'Cat', 'Lost', 'Orange tabby with red collar and bell', 'Hayatabad Phase 4', 'Approved'),
(2, 'Unknown white cat', 'Cat', 'Found', 'White short hair, green eyes, well groomed', 'Saddar Bazar', 'Approved');

INSERT INTO emergencies (reported_by, animal_description, priority, status) VALUES
(2, 'Injured dog limping badly, cannot walk, brown medium size', 'Critical', 'Dispatched'),
(2, 'Kitten stuck on rooftop crying for hours, orange tabby', 'High', 'Pending'),
(2, 'Dog hit by vehicle, bleeding, black and white', 'Critical', 'Resolved');
