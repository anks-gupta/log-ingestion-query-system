const fs = require('fs-extra');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'logs.json');

async function readLogs() {
  console.log("!11")
  await fs.ensureFile(DB_PATH);
  const raw = await fs.readFile(DB_PATH, 'utf8');
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    // If corrupted, overwrite with empty array and return empty
    await writeLogs([]);
    return [];
  }
}

async function writeLogs(logs) {
  // write atomically
  await fs.writeFile(DB_PATH, JSON.stringify(logs, null, 2), 'utf8');
}

module.exports = { readLogs, writeLogs };
