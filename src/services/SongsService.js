const { Pool } = require("pg");
const { nanoid } = require("nanoid");

class SongsService {
  constructor() {
    this._pool = new Pool();
  }

  async addSong(payload) {
    const {
      title,
      year,
      genre,
      performer,
      duration = null,
      albumId = null,
    } = payload;

    const id = `song-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO songs (id, title, year, genre, performer, duration, album_id)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING id
      `,
      values: [id, title, year, genre, performer, duration, albumId],
    };

    const result = await this._pool.query(query);
    return result.rows[0].id;
  }

  /* === GET ALL SONGS === */
  async getSongs({ title, performer }) {
    let queryText = `
    SELECT id, title, performer
    FROM songs
  `;

    const values = [];
    const conditions = [];

    if (title) {
      values.push(`%${title}%`);
      conditions.push(`title ILIKE $${values.length}`);
    }

    if (performer) {
      values.push(`%${performer}%`);
      conditions.push(`performer ILIKE $${values.length}`);
    }

    if (conditions.length) {
      queryText += ` WHERE ${conditions.join(" AND ")}`;
    }

    const result = await this._pool.query({
      text: queryText,
      values,
    });

    return result.rows;
  }

  /* === GET SONG BY ID === */
  async getSongById(id) {
    const query = {
      text: `
        SELECT id, title, year, genre, performer, duration, album_id AS "albumId"
        FROM songs
        WHERE id = $1
      `,
      values: [id],
    };

    const result = await this._pool.query(query);
    return result.rows[0];
  }

  /* === UPDATE SONG === */
  async editSongById(id, payload) {
    const {
      title,
      year,
      genre,
      performer,
      duration = null,
      albumId = null,
    } = payload;

    const query = {
      text: `
        UPDATE songs
        SET title = $1,
            year = $2,
            genre = $3,
            performer = $4,
            duration = $5,
            album_id = $6
        WHERE id = $7
        RETURNING id
      `,
      values: [title, year, genre, performer, duration, albumId, id],
    };

    const result = await this._pool.query(query);
    return result.rowCount;
  }

  /* === DELETE SONG === */
  async deleteSongById(id) {
    const query = {
      text: `
        DELETE FROM songs
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await this._pool.query(query);
    return result.rowCount;
  }
}

module.exports = SongsService;
