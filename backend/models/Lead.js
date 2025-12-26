import db from '../database.js';

export class Lead {
  static create(data) {
    return db.create(data);
  }

  static findById(id) {
    return db.findById(id);
  }

  static findAll() {
    return db.findAll();
  }

  static update(id, updates) {
    return db.update(id, updates);
  }

  static addActivity(id, activity) {
    return db.addActivity(id, activity);
  }

  static addAutomationLog(id, log) {
    return db.addAutomationLog(id, log);
  }
}
