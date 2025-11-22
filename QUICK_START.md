# Quick Start Guide - Login Setup

## ✅ Step 1: Parse Your Railway Connection String

You have this connection string:
```
mysql://root:mxeayFgTchWRSllOlgvQXBzOSSqaIYPV@shortline.proxy.rlwy.net:45049/railway
```

This breaks down to:
- **DB_HOST**: `shortline.proxy.rlwy.net`
- **DB_USER**: `root`
- **DB_PASSWORD**: `mxeayFgTchWRSllOlgvQXBzOSSqaIYPV`
- **DB_PORT**: `45049`
- **DB_NAME**: `railway`

## ✅ Step 2: Update Your .env File

Create/update `.env` file in `scholarship-system` folder:

```env
DB_HOST=shortline.proxy.rlwy.net
DB_USER=root
DB_PASSWORD=mxeayFgTchWRSllOlgvQXBzOSSqaIYPV
DB_PORT=45049
DB_NAME=railway
SESSION_SECRET=scholarship-secret-key-change-in-production-2024
PORT=5000
```

## ✅ Step 3: Run Database Schema

**Option A: Using Railway Console (Easiest)**
1. Go to Railway dashboard
2. Click on your MySQL service
3. Click "Query" tab
4. Copy and paste the contents of `database/schema.sql`
5. **IMPORTANT**: Change `USE scholarship_db;` to `USE railway;` or remove that line
6. Click "Run Query"

**Option B: Using MySQL Client**
```bash
mysql -h shortline.proxy.rlwy.net -P 45049 -u root -p railway < database/schema.sql
# When prompted, enter password: mxeayFgTchWRSllOlgvQXBzOSSqaIYPV
```

## ✅ Step 4: Run Sample Data (For Login)

**Option A: Using Railway Console**
1. In Railway Query tab
2. Copy and paste contents of `database/sample_data_railway.sql` (this file doesn't have USE statement)
3. Click "Run Query"

**Option B: Using MySQL Client**
```bash
mysql -h shortline.proxy.rlwy.net -P 45049 -u root -p railway < database/sample_data_railway.sql
```

## ✅ Step 5: Test Login

After running sample data, you can login with:

### Student Login:
- **Email**: `john@example.com`
- **Password**: `password123`

OR

- **Email**: `jane@example.com`
- **Password**: `password123`

OR

- **Email**: `raj@example.com`
- **Password**: `password123`

### Admin Login:
- **Username**: `admin`
- **Password**: `password123`

OR

- **Username**: `superadmin`
- **Password**: `password123`

## 🔍 Verify Tables Were Created

Run this in Railway Query tab:
```sql
SHOW TABLES;
```

You should see:
- Student
- Admin
- Provider
- Scholarship
- Criteria
- Application
- Feedback

## 🐛 Troubleshooting

**If login still doesn't work:**
1. Check that tables exist: `SHOW TABLES;`
2. Check that users exist: `SELECT * FROM Student;` and `SELECT * FROM Admin;`
3. Verify .env file has correct credentials
4. Restart your server: `npm start`

**If you get "Unknown database" error:**
- Make sure DB_NAME in .env is `railway` (not `scholarship_db`)

**If schema.sql fails:**
- Remove the `CREATE DATABASE` and `USE` lines since Railway already created the database
- Just run the CREATE TABLE statements

