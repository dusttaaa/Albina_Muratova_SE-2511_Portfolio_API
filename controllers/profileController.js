const Profile = require('../models/profileModel');
exports.getProfiles = (req, res) => {
    return res.status(200).json(Profile.getAll());
};
exports.getProfileById = (req, res) => {
    const id = Number(req.params.id);
    const profile = Profile.getById(id);
    if (!profile) {
        return res.status(404).json({
            error: 'Profile not found'
        });
    }
    return res.status(200).json(profile);
};
exports.createProfile = (req, res) => {
    const profile = Profile.create(req.body);
    return res.status(201).json(profile);
};
exports.updateProfile = (req, res) => {
    const id = Number(req.params.id);
    const profile = Profile.update(id, req.body);
    if (!profile) {
        return res.status(404).json({
            error: 'Profile not found'
        });
    }
    return res.status(200).json(profile);
};
exports.deleteProfile = (req, res) => {
    const id = Number(req.params.id);
    const deleted = Profile.remove(id);
    if (!deleted) {
        return res.status(404).json({
            error: 'Profile not found'
        });
    }
    return res.status(204).send();
};