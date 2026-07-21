import mongoose from 'mongoose';
import connectDB from './config/db.js';
import Incident from './models/Incident.js';
import ErrorOccurrence from './models/ErrorOccurrence.js';

const run = async () => {
  await connectDB();

  const incidentCounts = await Incident.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  console.log('--- Incidents by Status ---');
  console.log(incidentCounts);

  const totalIncidents = await Incident.countDocuments();
  console.log('Total Incidents:', totalIncidents);

  const totalErrorOccurrences = await ErrorOccurrence.countDocuments();
  console.log('Total ErrorOccurrences:', totalErrorOccurrences);

  const openIncidents = await Incident.find({
    status: { $in: ['New', 'Open', 'Assigned', 'In Progress', 'Monitoring'] },
  }).select('title toolModule status totalOccurrences');
  console.log('--- Open Incidents Summary ---');
  console.log(openIncidents);

  process.exit(0);
};

run().catch(err => {
  console.error(err);
  process.exit(1);
});
