const Joi = require('joi');
const { readLogs, writeLogs } = require('../utils/fileDb');

const logSchema = Joi.object({
  level: Joi.string().valid('error', 'warn', 'info', 'debug').required(),
  message: Joi.string().required(),
  resourceId: Joi.string().required(),
  timestamp: Joi.string().isoDate().required(),
  traceId: Joi.string().required(),
  spanId: Joi.string().required(),
  commit: Joi.string().required(),
  metadata: Joi.object().required()
});

async function createLog(req, res, io) {
  try {
    const { error, value } = logSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });

    const logs = await readLogs();
    logs.push(value);
    await writeLogs(logs);

    // Emit the new log to connected WebSocket clients
    if (io) io.emit('new_log', value);

    return res.status(201).json(value);
  } catch (err) {
    console.error('POST /logs error', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

function matchesFilter(log, filters) {
  if (filters.level && log.level !== filters.level) return false;
  if (filters.resourceId && log.resourceId !== filters.resourceId) return false;
  if (filters.traceId && log.traceId !== filters.traceId) return false;
  if (filters.spanId && log.spanId !== filters.spanId) return false;
  if (filters.commit && log.commit !== filters.commit) return false;

  if (filters.message) {
    const needle = filters.message.toLowerCase();
    if (!log.message || !log.message.toLowerCase().includes(needle)) return false;
  }

  if (filters.timestamp_start) {
    const start = new Date(filters.timestamp_start);
    const t = new Date(log.timestamp);
    if (isNaN(start.getTime()) || isNaN(t.getTime()) || t < start) return false;
  }

  if (filters.timestamp_end) {
    const end = new Date(filters.timestamp_end);
    const t = new Date(log.timestamp);
    if (isNaN(end.getTime()) || isNaN(t.getTime()) || t > end) return false;
  }

  return true;
}

async function getLogs(req, res) {
  try {
    const rawLogs = await readLogs();

    const filters = {
      level: req.query.level,
      message: req.query.message,
      resourceId: req.query.resourceId,
      timestamp_start: req.query.timestamp_start,
      timestamp_end: req.query.timestamp_end,
      traceId: req.query.traceId,
      spanId: req.query.spanId,
      commit: req.query.commit
    };

    const filtered = rawLogs.filter((l) => matchesFilter(l, filters));
    filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    return res.status(200).json(filtered);
  } catch (err) {
    console.error('GET /logs error', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = { createLog, getLogs };
