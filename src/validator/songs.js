
const validateSongPayload = payload => {
  const { title, year, genre, performer } = payload;

  if (!title || typeof title !== 'string') throw new Error();
  if (!year || typeof year !== 'number') throw new Error();
  if (!genre || typeof genre !== 'string') throw new Error();
  if (!performer || typeof performer !== 'string') throw new Error();
};

module.exports = { validateSongPayload };
