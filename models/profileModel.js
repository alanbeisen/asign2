const profiles = [
  {
    id: 1,
    name: 'Maya Stone',
    email: 'maya@example.com',
    title: 'UI Designer',
    biography: 'I design simple interfaces.'
  },
  {
    id: 2,
    name: 'Noah Reed',
    email: 'noah@example.com',
    title: 'Backend Developer',
    biography: 'I build web APIs.'
  }
];

let nextId = 3;

function getAllProfiles() {
  return profiles;
}

function getProfileById(id) {
  return profiles.find(profile => profile.id === id);
}

function createProfile(data) {
  const profile = {
    id: nextId,
    name: data.name,
    email: data.email,
    title: data.title,
    biography: data.biography
  };
  nextId += 1;
  profiles.push(profile);
  return profile;
}

function updateProfile(id, data) {
  const index = profiles.findIndex(profile => profile.id === id);
  if (index === -1) return null;
  profiles[index].name = data.name;
  profiles[index].email = data.email;
  profiles[index].title = data.title;
  profiles[index].biography = data.biography;
  return profiles[index];
}

function deleteProfile(id) {
  const index = profiles.findIndex(profile => profile.id === id);
  if (index === -1) return null;
  return profiles.splice(index, 1)[0];
}

module.exports = { getAllProfiles, getProfileById, createProfile, updateProfile, deleteProfile };
