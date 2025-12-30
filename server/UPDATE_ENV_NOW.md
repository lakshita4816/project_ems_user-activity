# ⚠️ URGENT: Update server/.env File

## Current Issue

Your `server/.env` file is using the **root user** with a hardcoded password. This is a security risk.

**Current (INSECURE):**
```env
DATABASE_URL="mysql://root:Amc2004@@localhost:3306/cms_dev"
```

## Solution: Update to Use App User

### If Using Docker:

Update `server/.env` to:

```env
# Database connection (SECURE - using app user)
# Get the password from your root .env file (MYSQL_APP_PASSWORD)
# Or check docker-compose.yml
DATABASE_URL="mysql://ems_app_user:YOUR_APP_PASSWORD@localhost:3306/cms_dev"

# Server configuration
PORT=4001
CORS_ORIGIN=http://localhost:3001
NODE_ENV=development
```

**To find YOUR_APP_PASSWORD:**
1. Check your root `.env` file for `MYSQL_APP_PASSWORD=...`
2. Or check `docker-compose.yml` for the password
3. Use that password in the DATABASE_URL above

### If Using Local MySQL (Not Docker):

**Step 1:** Create the app user in MySQL:

```sql
CREATE USER 'ems_app_user'@'localhost' IDENTIFIED BY 'your_secure_password_here';
GRANT ALL PRIVILEGES ON cms_dev.* TO 'ems_app_user'@'localhost';
FLUSH PRIVILEGES;
```

**Step 2:** Update `server/.env`:

```env
# Database connection (SECURE - using app user)
DATABASE_URL="mysql://ems_app_user:your_secure_password_here@localhost:3306/cms_dev"

# Server configuration
PORT=4001
CORS_ORIGIN=http://localhost:3001
NODE_ENV=development
```

## Quick Fix Script

If you want to keep using root temporarily (NOT recommended):

```env
# Database connection (TEMPORARY - using root)
# ⚠️ WARNING: Change to app user for production!
DATABASE_URL="mysql://root:Amc2004@@localhost:3306/cms_dev"

# Server configuration
PORT=4001
CORS_ORIGIN=http://localhost:3001
NODE_ENV=development
```

## After Updating

1. Save the file
2. Test the connection:
   ```bash
   cd server
   npm run prisma:generate
   npm run dev
   ```

## Why This Matters

- ✅ **App user** has limited permissions (only on `cms_dev` database)
- ✅ **Root user** has full database access (security risk)
- ✅ **Production best practice** is to never use root for applications

---

**See [UPDATE_ENV_INSTRUCTIONS.md](UPDATE_ENV_INSTRUCTIONS.md) for more details.**




