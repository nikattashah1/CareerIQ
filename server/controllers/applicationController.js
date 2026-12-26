const Application = require('../models/Application');

const FIELDS = [
  'company',
  'position',
  'status',
  'location',
  'appliedDate',
  'followUpDate',
  'jobUrl',
  'notes',
];

// Accept only known fields from the request body
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const notFound = (res) => res.status(404).json({ message: 'Application not found' });

exports.getApplications = async (req, res) => {
  const applications = await Application.find({ owner: req.userId }).sort({ createdAt: -1 });
  res.json(applications);
};

exports.getApplication = async (req, res) => {
  const application = await Application.findOne({ _id: req.params.id, owner: req.userId });
  if (!application) return notFound(res);
  res.json(application);
};

exports.createApplication = async (req, res) => {
  const application = await Application.create({ ...pick(req.body), owner: req.userId });
  res.status(201).json(application);
};

exports.updateApplication = async (req, res) => {
  const application = await Application.findOneAndUpdate(
    { _id: req.params.id, owner: req.userId },
    pick(req.body),
    { returnDocument: 'after', runValidators: true }
  );
  if (!application) return notFound(res);
  res.json(application);
};

exports.deleteApplication = async (req, res) => {
  const application = await Application.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!application) return notFound(res);
  res.json({ message: 'Application deleted' });
};
