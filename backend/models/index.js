const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  description: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const PlanSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  schedule: [{
    time: String,
    activity: String,
    lead: String,
    priority: String
  }],
  budget: [{
    category: String,
    amount: Number
  }],
  resources: [String],
  volunteers_needed: Number,
  risk_checklist: [String],
  createdAt: { type: Date, default: Date.now }
});

const Event = mongoose.model('Event', EventSchema);
const Plan = mongoose.model('Plan', PlanSchema);

module.exports = { Event, Plan };
