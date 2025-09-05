import cron from 'node-cron';
import { Pool } from 'pg';

console.log('Scheduler is starting...');

const connectionString = process.env.DATABASE_URL!;

if (!connectionString) {
  console.error('DATABASE_URL is not set in the environment variables.');
  process.exit(1);
}

const pool = new Pool({
  connectionString,
  ssl: {
    rejectUnauthorized: false,
  },
});

console.log('Connected to the database successfully.');

async function resetLicenseUsage() {
  const CURRENT_TIME = new Date().toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta' });
  console.log('Resetting license usage at:', CURRENT_TIME);

  try {
    const result = await pool.query('UPDATE licenses SET used = 0 WHERE used > 0');
    console.log(`License usage reset for ${result.rowCount} licenses.`);
  } catch (error) {
    console.error('Error resetting license usage:', error);
  }
}

const cronSchedule = '0 0 * * *';

cron.schedule(cronSchedule, resetLicenseUsage);
console.log(`Scheduled task to reset license usage every day at midnight (cron: ${cronSchedule}).`);
console.log('Scheduler is running...');

export { resetLicenseUsage }
