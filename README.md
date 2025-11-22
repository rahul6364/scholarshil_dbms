# Scholarship Recommendation System

A complete, production-quality Node.js + Express + MySQL web application for a DBMS mini-project. This system demonstrates advanced SQL operations including CRUD, JOINs, filtering, authentication queries, application tracking, and intelligent recommendation logic based on SQL conditions.

## 🎯 Features

- **Clean MVC Architecture**: Organized structure with separation of concerns
- **Dual Authentication**: Student and Admin login with session management
- **SQL-Powered Recommendations**: Complex JOIN queries matching students to scholarships based on multiple criteria
- **Complete CRUD Operations**: Full database management for scholarships, providers, applications
- **Application Tracking**: Students can apply and track application status
- **Admin Dashboard**: Comprehensive admin panel for managing the system
- **Bootstrap UI**: Clean, responsive interface with Bootstrap 5

## 📦 Project Structure

```
scholarship-system/
├── server.js                 # Main Express server
├── package.json              # Dependencies and scripts
├── .env.example              # Environment variables template
├── database/
│   ├── schema.sql           # Complete database schema
│   └── sample_data.sql      # Sample data for testing
├── src/
│   ├── config/
│   │   └── db.js            # MySQL connection pool
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── adminController.js
│   │   ├── scholarshipController.js
│   │   └── recommendController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── scholarshipRoutes.js
│   │   └── recommendRoutes.js
│   ├── views/
│   │   ├── index.ejs        # Login choice page
│   │   ├── student_dashboard.ejs
│   │   ├── admin_dashboard.ejs
│   │   └── error.ejs
│   └── public/
│       ├── css/
│       │   └── style.css
│       └── js/
│           ├── student.js
│           └── admin.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MySQL database (Railway MySQL recommended)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd scholarship-system
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your Railway MySQL credentials:
   ```env
   DB_HOST=your-railway-host
   DB_USER=your-db-user
   DB_PASSWORD=your-db-password
   DB_PORT=3306
   DB_NAME=scholarship_db
   SESSION_SECRET=your-secret-key
   PORT=5000
   ```

### Railway MySQL Setup

1. **Create Railway Account:**
   - Go to [railway.app](https://railway.app)
   - Sign up or log in

2. **Create New Project:**
   - Click "New Project"
   - Select "Provision MySQL"

3. **Get Connection Details:**
   - Click on your MySQL service
   - Go to "Variables" tab
   - Copy `MYSQLHOST`, `MYSQLUSER`, `MYSQLPASSWORD`, `MYSQLPORT`
   - Update your `.env` file with these values

4. **Create Database:**
   - Use Railway's MySQL console or connect via MySQL client
   - Run the SQL from `database/schema.sql` to create tables
   - Optionally run `database/sample_data.sql` for test data

### Database Schema

The system uses 7 main tables:

- **Student**: Student profiles with academic and personal information
- **Admin**: Admin user accounts
- **Provider**: Scholarship providers (NGOs, Government, etc.)
- **Scholarship**: Available scholarships
- **Criteria**: Eligibility criteria for each scholarship
- **Application**: Student applications for scholarships
- **Feedback**: Student feedback on the system

See `database/schema.sql` for complete table definitions.

### Running the Application

1. **Start the server:**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

2. **Access the application:**
   - Open browser to `http://localhost:5000`
   - You'll see the login choice page

3. **Test Database Connection:**
   - Visit `http://localhost:5000/api/test-db`
   - Should return connection status

## 🔐 Default Credentials

After running `sample_data.sql`:

**Student Login:**
- Email: `john@example.com`
- Password: `password123`

**Admin Login:**
- Username: `admin`
- Password: `password123`

⚠️ **Change these passwords in production!**

## 📊 Core SQL Queries

### Login Queries
```sql
-- Student Login (with bcrypt verification)
SELECT * FROM Student WHERE email = ?;

-- Admin Login (with bcrypt verification)
SELECT * FROM Admin WHERE username = ?;
```

### Recommendation Query (MOST IMPORTANT)
```sql
SELECT sc.name, sc.amount, pr.name AS provider
FROM Student st
JOIN Criteria c ON
    st.income <= c.min_income AND
    st.percentage >= c.min_percentage AND
    (c.gender = 'Any' OR c.gender = st.gender) AND
    (c.community = 'Any' OR c.community = st.community) AND
    (c.sports_required = 0 OR st.sports = 1) AND
    (c.disability_required = 0 OR st.disability = 1)
JOIN Scholarship sc ON sc.scholarship_id = c.scholarship_id
JOIN Provider pr ON pr.provider_id = sc.provider_id
WHERE st.student_id = ?;
```

### CRUD Operations
- **Insert Student**: `INSERT INTO Student (...) VALUES (...)`
- **Insert Scholarship**: `INSERT INTO Scholarship (...) VALUES (...)`
- **Update Scholarship**: `UPDATE Scholarship SET ... WHERE scholarship_id = ?`
- **Delete Scholarship**: `DELETE FROM Scholarship WHERE scholarship_id = ?`
- **Apply for Scholarship**: `INSERT INTO Application (...) VALUES (...)`
- **Approve/Reject**: `UPDATE Application SET status = ? WHERE application_id = ?`

## 🎨 User Flows

### Student Flow
1. Visit homepage → Choose "Student Login"
2. Login with email/password
3. Access Student Dashboard
4. View profile, browse scholarships, get recommendations
5. Apply for scholarships
6. Track application status
7. Submit feedback

### Admin Flow
1. Visit homepage → Choose "Admin Login"
2. Login with username/password
3. Access Admin Dashboard
4. Add/manage providers
5. Add/manage scholarships with criteria
6. View all applications
7. Approve/reject applications
8. View all students

## 🔧 API Endpoints

### Authentication
- `GET /auth` - Login choice page
- `POST /auth/student/login` - Student login
- `POST /auth/admin/login` - Admin login
- `GET /auth/logout` - Logout

### Student Routes
- `GET /student/dashboard` - Student dashboard
- `GET /student/profile` - Get student profile
- `GET /student/scholarships` - List all scholarships
- `GET /student/recommended` - Get recommended scholarships
- `POST /student/apply` - Apply for scholarship
- `GET /student/applications` - View applications
- `POST /student/feedback` - Submit feedback

### Admin Routes
- `GET /admin/dashboard` - Admin dashboard
- `POST /admin/providers` - Add provider
- `POST /admin/scholarships` - Add scholarship
- `PUT /admin/scholarships/:id` - Update scholarship
- `DELETE /admin/scholarships/:id` - Delete scholarship
- `GET /admin/applications` - View all applications
- `POST /admin/applications/:id/status` - Update application status
- `GET /admin/students` - View all students

### Scholarship API
- `GET /api/scholarships` - List all scholarships
- `GET /api/scholarships/:id` - Get scholarship by ID
- `POST /api/scholarships` - Create scholarship
- `PUT /api/scholarships/:id` - Update scholarship
- `DELETE /api/scholarships/:id` - Delete scholarship

### Recommendations
- `GET /api/recommend` - Get recommended scholarships for logged-in student

### Testing
- `GET /api/test-db` - Test database connection

## 🛠️ Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL2** - MySQL driver with connection pooling
- **EJS** - Template engine
- **Express-Session** - Session management
- **Bcryptjs** - Password hashing
- **Bootstrap 5** - UI framework
- **Railway** - Cloud MySQL hosting

## 📝 Development Notes

- **Password Security**: Uses bcrypt for password hashing (production best practice)
- **Session Management**: Express-session with secure cookies
- **SQL Injection Prevention**: Uses parameterized queries throughout
- **Error Handling**: Comprehensive error handling in all controllers
- **Code Organization**: Clean MVC pattern with separation of concerns

## 🐛 Troubleshooting

**Database Connection Issues:**
- Verify Railway MySQL credentials in `.env`
- Check Railway service is running
- Test connection with `/api/test-db` endpoint

**Login Not Working:**
- Ensure sample data is loaded
- Check password hashes match (use bcrypt.hashSync)
- Verify session secret is set

**Recommendations Not Showing:**
- Ensure student profile has complete data (income, percentage, etc.)
- Check Criteria table has matching records
- Verify JOIN conditions in recommendation query

## 📄 License

This project is created for educational purposes as a DBMS mini-project.

## 👨‍💻 Author

Created for DBMS Mini-Project - Scholarship Recommendation System

---

**Note**: This is a production-quality implementation demonstrating advanced SQL operations, clean architecture, and best practices for Node.js/Express applications.

