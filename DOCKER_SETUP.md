# Docker Setup Guide

This guide explains how to set up and use MySQL 8.0 with Docker for the Analytics Dashboard project.

## Prerequisites

- Docker Desktop installed and running
- Docker Compose (included with Docker Desktop)

## Quick Start

### 1. Configure Environment Variables

Create a `.env` file in the project root (or use the existing one):

```env
# MySQL Root Password (for admin access)
MYSQL_ROOT_PASSWORD=your_secure_root_password

# MySQL App User Password (for application access)
MYSQL_APP_PASSWORD=your_secure_app_password
```

**⚠️ IMPORTANT:** Change these passwords before deploying to production!

### 2. Start MySQL Container

```bash
docker-compose up -d
```

This will:
- Pull MySQL 8.0 image (if not already present)
- Create and start the `analytics_mysql` container
- Create the `cms_dev` database
- Create the `ems_app_user` with the specified password
- Automatically run SQL initialization files:
  - `emsdb_backup.sql` (if exists)
  - `analytics_migration.sql`

### 3. Verify Database is Running

```bash
# Check container status
docker-compose ps

# Check logs
docker-compose logs mysql

# Test connection
docker exec -it analytics_mysql mysql -u ems_app_user -p cms_dev
```

Enter the app password when prompted.

## Configuration Details

### Database Credentials

- **Database Name:** `cms_dev`
- **Root User:** `root` (password from `MYSQL_ROOT_PASSWORD`)
- **App User:** `ems_app_user` (password from `MYSQL_APP_PASSWORD`)
- **Port:** `3306` (mapped to host)

### Connection Strings

**For Application (use app user):**
```
mysql://ems_app_user:YOUR_APP_PASSWORD@localhost:3306/cms_dev
```

**For Admin Access (use root):**
```
mysql://root:YOUR_ROOT_PASSWORD@localhost:3306/cms_dev
```

### Update Server .env

Update `server/.env`:

```env
DATABASE_URL="mysql://ems_app_user:YOUR_APP_PASSWORD@localhost:3306/cms_dev"
```

## Common Operations

### Start MySQL
```bash
docker-compose up -d
```

### Stop MySQL
```bash
docker-compose stop
```

### Stop and Remove Container (keeps data)
```bash
docker-compose down
```

### Stop and Remove Container + Data (⚠️ DESTRUCTIVE)
```bash
docker-compose down -v
```

### View Logs
```bash
docker-compose logs -f mysql
```

### Connect to MySQL Container
```bash
# Using app user
docker exec -it analytics_mysql mysql -u ems_app_user -p cms_dev

# Using root user
docker exec -it analytics_mysql mysql -u root -p
```

### Execute SQL File
```bash
# From host machine
docker exec -i analytics_mysql mysql -u ems_app_user -p cms_dev < your_file.sql

# Or copy file into container first
docker cp your_file.sql analytics_mysql:/tmp/
docker exec -it analytics_mysql mysql -u ems_app_user -p cms_dev < /tmp/your_file.sql
```

### Backup Database
```bash
docker exec analytics_mysql mysqldump -u root -p cms_dev > backup_$(date +%Y%m%d_%H%M%S).sql
```

### Restore Database
```bash
docker exec -i analytics_mysql mysql -u root -p cms_dev < backup_file.sql
```

## Data Persistence

Database data is stored in a Docker volume named `mysql_data`. This means:
- Data persists even if you stop/remove the container
- Data persists across container restarts
- To completely remove data, use `docker-compose down -v`

### View Volume Information
```bash
docker volume ls
docker volume inspect analytics_dashboard_mysql_data
```

## Troubleshooting

### Container Won't Start

**Check logs:**
```bash
docker-compose logs mysql
```

**Common issues:**
- Port 3306 already in use: Stop other MySQL instances or change port mapping
- Permission errors: Check file permissions on SQL files
- Password issues: Verify `.env` file has correct passwords

### Connection Refused

1. **Verify container is running:**
   ```bash
   docker-compose ps
   ```

2. **Check if MySQL is ready:**
   ```bash
   docker-compose logs mysql | grep "ready for connections"
   ```

3. **Test connection from inside container:**
   ```bash
   docker exec -it analytics_mysql mysql -u ems_app_user -p cms_dev
   ```

### SQL Files Not Running

SQL files in `/docker-entrypoint-initdb.d/` only run when the database is **first initialized** (empty data directory).

**To re-run initialization:**
1. Stop container: `docker-compose down`
2. Remove volume: `docker volume rm analytics_dashboard_mysql_data`
3. Start again: `docker-compose up -d`

**Or manually run SQL files:**
```bash
docker exec -i analytics_mysql mysql -u root -p cms_dev < analytics_migration.sql
```

### Reset Everything

**⚠️ WARNING: This deletes all data!**

```bash
docker-compose down -v
docker-compose up -d
```

### Change Passwords

1. Update `.env` file with new passwords
2. Stop container: `docker-compose down -v`
3. Start again: `docker-compose up -d`

**Note:** Changing passwords requires recreating the container and volume.

### Port Already in Use

If port 3306 is already in use, modify `docker-compose.yml`:

```yaml
ports:
  - "3307:3306"  # Use 3307 on host instead
```

Then update connection strings to use port `3307`.

## Health Checks

The container includes a health check that verifies MySQL is responding:

```bash
# Check health status
docker inspect analytics_mysql | grep -A 10 Health
```

## Production Considerations

### Security

1. **Use strong passwords** - Generate secure random passwords
2. **Don't expose root password** - Use app user for application
3. **Use environment variables** - Never commit passwords to git
4. **Limit network access** - Use Docker networks instead of exposing ports
5. **Regular backups** - Set up automated backup strategy

### Performance

1. **Resource limits** - Add CPU/memory limits in `docker-compose.yml`
2. **Volume optimization** - Use named volumes for better performance
3. **Connection pooling** - Configure connection limits in application

### Monitoring

1. **Log aggregation** - Set up log collection
2. **Metrics** - Monitor database performance
3. **Alerts** - Set up alerts for container health

## Next Steps

1. ✅ Start MySQL: `docker-compose up -d`
2. ✅ Verify connection: Test with `mysql` client
3. ✅ Update `server/.env` with app user credentials
4. ✅ Run Prisma generate: `cd server && npm run prisma:generate`
5. ✅ Start server: `cd server && npm run dev`
6. ✅ Load test data: `docker exec -i analytics_mysql mysql -u ems_app_user -p cms_dev < test_data_dump.sql`

## Additional Resources

- [MySQL Docker Hub](https://hub.docker.com/_/mysql)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [MySQL 8.0 Documentation](https://dev.mysql.com/doc/refman/8.0/en/)

