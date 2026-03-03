const validateAlbumPayload = ({ name, year }) => {
  if (!name || typeof name !== 'string') {
    throw new Error('Invalid name');
  }
  if (!year || typeof year !== 'number') {
    throw new Error('Invalid year');
  }
};

module.exports = { validateAlbumPayload };
