import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'leads.json');
let db = null;

// Simple JSON-based storage (no native dependencies)
let leadsData = [];

// Initialize database
function initDB() {
  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, 'utf8');
      leadsData = JSON.parse(data);
    } else {
      leadsData = [];
      saveDB();
    }
  } catch (error) {
    console.error('Error initializing database:', error);
    leadsData = [];
  }
}

function saveDB() {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(leadsData, null, 2));
  } catch (error) {
    console.error('Error saving database:', error);
  }
}

// Initialize on import
initDB();

export default {
  create: (data) => {
    const lead = {
      id: leadsData.length > 0 ? Math.max(...leadsData.map(l => l.id)) + 1 : 1,
      ...data,
      automation_log: data.automation_log || [],
      activity_timeline: data.activity_timeline || [],
      created_at: new Date().toISOString()
    };
    leadsData.push(lead);
    saveDB();
    return lead;
  },

  findById: (id) => {
    return leadsData.find(lead => lead.id === id) || null;
  },

  findAll: () => {
    return [...leadsData].reverse(); // Return newest first
  },

  update: (id, updates) => {
    const index = leadsData.findIndex(lead => lead.id === id);
    if (index !== -1) {
      // Preserve arrays if not being updated
      if (!updates.automation_log && leadsData[index].automation_log) {
        updates.automation_log = leadsData[index].automation_log;
      }
      if (!updates.activity_timeline && leadsData[index].activity_timeline) {
        updates.activity_timeline = leadsData[index].activity_timeline;
      }
      leadsData[index] = { ...leadsData[index], ...updates };
      saveDB();
      return leadsData[index];
    }
    return null;
  },

  addActivity: (id, activity) => {
    const index = leadsData.findIndex(lead => lead.id === id);
    if (index !== -1) {
      if (!leadsData[index].activity_timeline) {
        leadsData[index].activity_timeline = [];
      }
      leadsData[index].activity_timeline.push({
        ...activity,
        timestamp: new Date().toISOString()
      });
      saveDB();
      return leadsData[index];
    }
    return null;
  },

  addAutomationLog: (id, log) => {
    const index = leadsData.findIndex(lead => lead.id === id);
    if (index !== -1) {
      if (!leadsData[index].automation_log) {
        leadsData[index].automation_log = [];
      }
      leadsData[index].automation_log.push(log);
      saveDB();
      return leadsData[index];
    }
    return null;
  }
};
