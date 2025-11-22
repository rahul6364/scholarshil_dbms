# Database Setup Guide

## Fixing Database Connection Error

If you're getting `ENOTFOUND mysql.railway.internal` error, follow these steps:

### Option 1: Use Railway MySQL (Recommended)

1. **Create Railway Account:**
   - Go to https://railway.app
   - Sign up or log in

2. **Create MySQL Database:**
   - Click "New Project"
   - Select "Provision MySQL"
   - Wait for the database to be created

3. **Get Connection Details:**
   - Click on your MySQL service
   - Go to "Variables" tab
   - Copy these values:
     - `MYSQLHOST` → Use as `DB_HOST`
     - `MYSQLUSER` → Use as `DB_USER`
     - `MYSQLPASSWORD` → Use as `DB_PASSWORD`
     - `MYSQLPORT` → Use as `DB_PORT`

4. **Create .env file:**
   ```bash
   cp .env.example .env
   ```

5. **Update .env with Railway credentials:**
   ```env
   DB_HOST=your-railway-host.railway.app
   DB_USER=your-railway-user
   DB_PASSWORD=your-railway-password
   DB_PORT=3306
   DB_NAME=railway
   SESSION_SECRET=your-secret-key
   PORT=5000
   ```

6. **Run Database Schema:**
   - Use Railway's MySQL console (click "Query" tab)
   - Or connect via MySQL client
   - Run the SQL from `database/schema.sql`

### Option 2: Use Local MySQL

1. **Install MySQL locally** (if not installed)

2. **Create .env file:**
   ```bash
   cp .env.example .env
   ```

3. **Update .env for local MySQL:**
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your-local-mysql-password
   DB_PORT=3306
   DB_NAME=scholarship_db
   SESSION_SECRET=your-secret-key
   PORT=5000
   ```

4. **Create database:**
   ```sql
   CREATE DATABASE scholarship_db;
   ```

5. **Run schema:**
   ```bash
   mysql -u root -p scholarship_db < database/schema.sql
   ```

6. **Optional - Add sample data:**
   ```bash
   mysql -u root -p scholarship_db < database/sample_data.sql
   ```

### Testing Connection

After setting up, test the connection:
```bash
npm start
```

Then visit: http://localhost:5000/api/test-db

You should see:
```json
{
  "connected": true,
  "current_time": "...",
  "database": "..."
}
```

### Troubleshooting

**Error: ENOTFOUND mysql.railway.internal**
- Your .env file is missing or has wrong credentials
- Check that DB_HOST matches your Railway MySQL host exactly
- Railway hosts usually look like: `containers-us-west-123.railway.app`

**Error: Access denied**
- Check DB_USER and DB_PASSWORD are correct
- For Railway, use the exact values from Variables tab

**Error: Unknown database**
- Make sure DB_NAME matches your database name
- For Railway, it's usually `railway` (not `scholarship_db`)
- Or create the database first using Railway console

mysql://root:mxeayFgTchWRSllOlgvQXBzOSSqaIYPV@shortline.proxy.rlwy.net:45049/railway

