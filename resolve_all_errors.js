import mongoose from 'mongoose';
import connectDB from './config/db.js';
import Incident from './models/Incident.js';
import ErrorOccurrence from './models/ErrorOccurrence.js';
import { cacheInvalidate } from './utils/adminCache.js';

const resolveAll = async () => {
  await connectDB();

  const activeQuery = { status: { $in: ['New', 'Open', 'Assigned', 'In Progress', 'Monitoring'] } };
  const countBefore = await Incident.countDocuments(activeQuery);
  console.log(`Found ${countBefore} active incidents to resolve.`);

  const result = await Incident.updateMany(activeQuery, {
    $set: {
      status: 'Resolved',
      resolutionSummary: 'Resolved via automated administrative script',
      fixedByName: 'System Admin',
      notes: 'Marked resolved as past errors are fixed.',
    },
    $push: {
      timeline: {
        state: 'Resolved',
        timestamp: new Date(),
        notes: 'Batch resolved via administrative cleanup script.',
      },
      auditLog: {
        action: 'Batch-Resolved',
        timestamp: new Date(),
        user: 'System Admin',
        details: 'All active incidents marked resolved by script.',
      },
    },
  });

  console.log(`Successfully updated ${result.modifiedCount} active incidents to 'Resolved'!`);

  cacheInvalidate('analytics');
  console.log('Analytics cache invalidated.');

  process.exit(0);
};

resolveAll().catch(err => {
  console.error('Failed to resolve incidents:', err);
  process.exit(1);
});
