const model = require('../models/profileModel');

function readId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1 || String(id) !== req.params.id) {
    res.status(400).json({ error: 'Profile ID must be a positive integer' });
    return null;
  }
  return id;
}

function listProfiles(req, res) {
  res.json(model.getAllProfiles());
}

function getProfile(req, res) {
  const id = readId(req, res);
  if (id === null) return;

  const profile = model.getProfileById(id);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.json(profile);
}

function createProfile(req, res) {
  const profile = model.createProfile(req.body);
  res.status(201).location('/api/profiles/' + profile.id).json(profile);
}

function updateProfile(req, res) {
  const id = readId(req, res);
  if (id === null) return;

  const profile = model.updateProfile(id, req.body);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.json(profile);
}

function deleteProfile(req, res) {
  const id = readId(req, res);
  if (id === null) return;

  const profile = model.deleteProfile(id);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.json({ message: 'Profile deleted', id: profile.id });
}

module.exports = { listProfiles, getProfile, createProfile, updateProfile, deleteProfile };
