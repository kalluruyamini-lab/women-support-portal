const router = require('express').Router();
const Resource = require('../models/Resource');
const requireAdmin = require('../middleware/auth');

const FIELDS = ['title', 'category', 'description', 'contactNumber', 'websiteLink'];
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

function sendError(res, err) {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(err.errors).map((e) => e.message).join(', ') });
  }
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid id or value' });
  console.error(err);
  res.status(500).json({ message: 'Server error' });
}

// Public: get all
router.get('/', async (req, res) => {
  try {
    res.json(await Resource.find().sort({ dateAdded: -1 }));
  } catch (err) { sendError(res, err); }
});

// Public: get one
router.get('/:id', async (req, res) => {
  try {
    const item = await Resource.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Resource not found' });
    res.json(item);
  } catch (err) { sendError(res, err); }
});

// Admin: add
router.post('/', requireAdmin, async (req, res) => {
  try {
    res.status(201).json(await Resource.create(pick(req.body)));
  } catch (err) { sendError(res, err); }
});

// Admin: update
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const item = await Resource.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Resource not found' });
    res.json(item);
  } catch (err) { sendError(res, err); }
});

// Admin: delete
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const item = await Resource.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Resource not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { sendError(res, err); }
});

module.exports = router;
