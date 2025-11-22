-- Sample Data for Scholarship Recommendation System

USE scholarship_db;

-- Insert Sample Admins
-- Password for both: "password123" (hashed with bcrypt)
-- Use bcrypt.hashSync('password123', 10) to generate new hashes
INSERT INTO Admin (username, password, role) VALUES
('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'admin'),
('superadmin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'superadmin');

-- Insert Sample Providers
INSERT INTO Provider (name, type, contact_email) VALUES
('Education Foundation', 'NGO', 'foundation@edu.org'),
('Government Scholarship Board', 'Government', 'scholarship@gov.in'),
('Corporate CSR Program', 'Corporate', 'csr@corp.com'),
('Merit Scholarship Trust', 'Trust', 'merit@trust.org');

-- Insert Sample Scholarships
INSERT INTO Scholarship (provider_id, name, amount, deadline, description) VALUES
(1, 'Merit Scholarship Program', 50000.00, '2025-12-31', 'For students with excellent academic performance'),
(2, 'Need-Based Financial Aid', 30000.00, '2025-11-30', 'For students from low-income families'),
(3, 'Sports Excellence Scholarship', 40000.00, '2025-10-31', 'For students excelling in sports'),
(4, 'Community Development Grant', 25000.00, '2025-09-30', 'For students from specific communities'),
(1, 'Disability Support Scholarship', 35000.00, '2025-12-31', 'For students with disabilities'),
(2, 'Women Empowerment Scholarship', 45000.00, '2025-11-30', 'For female students pursuing higher education');

-- Insert Sample Criteria
INSERT INTO Criteria (scholarship_id, min_income, min_percentage, gender, community, sports_required, disability_required) VALUES
(1, 500000.00, 85.00, 'Any', 'Any', 0, 0),
(2, 300000.00, 70.00, 'Any', 'Any', 0, 0),
(3, 1000000.00, 75.00, 'Any', 'Any', 1, 0),
(4, 400000.00, 80.00, 'Any', 'SC', 0, 0),
(5, 500000.00, 65.00, 'Any', 'Any', 0, 1),
(6, 600000.00, 80.00, 'Female', 'Any', 0, 0);

-- Insert Sample Students
-- Password for all: "password123" (hashed with bcrypt)
-- Use bcrypt.hashSync('password123', 10) to generate new hashes
INSERT INTO Student (name, email, password, gender, community, religion, income, percentage, sports, disability) VALUES
('John Doe', 'john@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Male', 'General', 'Hindu', 250000.00, 88.50, 0, 0),
('Jane Smith', 'jane@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Female', 'SC', 'Christian', 200000.00, 82.00, 1, 0),
('Raj Kumar', 'raj@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Male', 'OBC', 'Hindu', 350000.00, 75.00, 0, 1);

-- Insert Sample Applications
INSERT INTO Application (student_id, scholarship_id, status) VALUES
(1, 1, 'PENDING'),
(2, 3, 'APPROVED'),
(3, 5, 'PENDING');

-- Insert Sample Feedback
INSERT INTO Feedback (student_id, rating, comment) VALUES
(2, 5, 'Excellent scholarship program, very helpful!'),
(1, 4, 'Good process, but could be faster.');

