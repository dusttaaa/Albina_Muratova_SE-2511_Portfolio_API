let profiles = [
    {
        id: 1,
        name: 'Albina Muratova',
        email: 'albina@example.com',
        title: 'Software Engineering Student',
        biography:'I am interested in web development and IT management.'
    },
    {
        id: 2,
        name: 'Aruzhan Kazhumuratova',
        email: 'aruzhan@example.com',
        title: 'UI/UX Designer',
        biography: 'I enjoy creating simple and user-friendly designs.'
    }
];
const getAll = () => profiles;
const getById = (id) => {
    return profiles.find(profile => profile.id === id);
};
const create = ({ name, email, title, biography }) => {
    const profile = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        title: title.trim(),
        biography: biography.trim()
    };
    profiles.push(profile);
    return profile;
};
const update = (id, { name, email, title, biography }) => {
    const profile = getById(id);
    if (!profile) {
        return undefined;
    }
    profile.name = name.trim();
    profile.email = email.trim();
    profile.title = title.trim();
    profile.biography = biography.trim();
    return profile;
};
const remove = (id) => {
    const index = profiles.findIndex(profile => profile.id === id);
    if (index === -1) {
        return false;
    }
    profiles.splice(index, 1);
    return true;
};
module.exports = { getAll, getById, create, update, remove };
