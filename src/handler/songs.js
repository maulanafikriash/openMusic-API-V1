const SongsService = require("../services/SongsService");
const { validateSongPayload } = require("../validator/songs");
const ClientError = require("../exceptions/ClientError");

class SongsHandler {
  constructor() {
    this._service = new SongsService();

    this.postSong = this.postSong.bind(this);
    this.getSongs = this.getSongs.bind(this);
    this.getSongById = this.getSongById.bind(this);
    this.putSongById = this.putSongById.bind(this);
    this.deleteSongById = this.deleteSongById.bind(this);
  }

  /* === POST /songs === */
  async postSong(req, res, next) {
    try {
      validateSongPayload(req.body);

      const songId = await this._service.addSong(req.body);

      res.status(201).json({
        status: "success",
        data: {
          songId,
        },
      });
    } catch (error) {
      next(new ClientError(error.message, 400));
    }
  }

  /* === GET /songs === */
  async getSongs(req, res, next) {
    try {
      const { title, performer } = req.query;

      const songs = await this._service.getSongs({
        title,
        performer,
      });

      return res.status(200).json({
        status: "success",
        data: {
          songs,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /* === GET /songs/:id === */
  async getSongById(req, res, next) {
    try {
      const song = await this._service.getSongById(req.params.id);

      if (!song) {
        throw new ClientError("Lagu tidak ditemukan", 404);
      }

      res.json({
        status: "success",
        data: {
          song,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /* === PUT /songs/:id === */
  async putSongById(req, res, next) {
    try {
      validateSongPayload(req.body);

      const result = await this._service.editSongById(req.params.id, req.body);

      if (!result) {
        throw new ClientError("Gagal memperbarui lagu", 404);
      }

      res.json({
        status: "success",
        message: "Lagu berhasil diperbarui",
      });
    } catch (error) {
      next(
        error instanceof ClientError ? error : new ClientError(error.message),
      );
    }
  }

  /* === DELETE /songs/:id === */
  async deleteSongById(req, res, next) {
    try {
      const result = await this._service.deleteSongById(req.params.id);

      if (!result) {
        throw new ClientError("Lagu gagal dihapus", 404);
      }

      res.json({
        status: "success",
        message: "Lagu berhasil dihapus",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = SongsHandler;
