-- Scholarship Recommendation System Database Schema
-- For Railway MySQL (database already exists, so no CREATE DATABASE needed)

-- Student Table
CREATE TABLE IF NOT EXISTS Student (
  student_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(120) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  gender VARCHAR(20),
  community VARCHAR(50),
  religion VARCHAR(50),
  income DECIMAL(10,2),
  percentage DECIMAL(5,2),
  sports TINYINT(1) DEFAULT 0,
  disability TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Admin Table
CREATE TABLE IF NOT EXISTS Admin (
  admin_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(120) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Provider Table
CREATE TABLE IF NOT EXISTS Provider (
  provider_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  type VARCHAR(100),
  contact_email VARCHAR(120),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Scholarship Table
CREATE TABLE IF NOT EXISTS Scholarship (
  scholarship_id INT AUTO_INCREMENT PRIMARY KEY,
  provider_id INT,
  name VARCHAR(150) NOT NULL,
  amount DECIMAL(10,2),
  deadline DATE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (provider_id) REFERENCES Provider(provider_id) ON DELETE SET NULL
);

-- Criteria Table
CREATE TABLE IF NOT EXISTS Criteria (
  criteria_id INT AUTO_INCREMENT PRIMARY KEY,
  scholarship_id INT NOT NULL,
  min_income DECIMAL(10,2),
  min_percentage DECIMAL(5,2),
  gender VARCHAR(20) DEFAULT 'Any',
  community VARCHAR(50) DEFAULT 'Any',
  sports_required TINYINT(1) DEFAULT 0,
  disability_required TINYINT(1) DEFAULT 0,
  FOREIGN KEY (scholarship_id) REFERENCES Scholarship(scholarship_id) ON DELETE CASCADE
);

-- Application Table
CREATE TABLE IF NOT EXISTS Application (
  application_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  scholarship_id INT NOT NULL,
  status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
  applied_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES Student(student_id) ON DELETE CASCADE,
  FOREIGN KEY (scholarship_id) REFERENCES Scholarship(scholarship_id) ON DELETE CASCADE
);

-- Feedback Table
CREATE TABLE IF NOT EXISTS Feedback (
  feedback_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES Student(student_id) ON DELETE CASCADE
);

