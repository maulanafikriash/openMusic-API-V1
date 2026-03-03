const AlbumsService = require("../services/AlbumsService");
const { validateAlbumPayload } = require("../validator/albums");
const ClientError = require("../exceptions/ClientError");

class AlbumsHandler {
  constructor() {
    this._service = new AlbumsService();

    this.postAlbum = this.postAlbum.bind(this);
    this.getAlbumById = this.getAlbumById.bind(this);
    this.putAlbumById = this.putAlbumById.bind(this);
    this.deleteAlbumById = this.deleteAlbumById.bind(this);
  }

  /* === POST /albums === */
  async postAlbum(req, res, next) {
    try {
      validateAlbumPayload(req.body);

      const albumId = await this._service.addAlbum(req.body);

      res.status(201).json({
        status: "success",
        data: {
          albumId,
        },
      });
    } catch (error) {
      next(new ClientError(error.message, 400));
    }
  }

  /* === GET /albums/:id === */
  async getAlbumById(req, res, next) {
    try {
      const album = await this._service.getAlbumById(req.params.id);

      res.status(200).json({
        status: "success",
        data: {
          album,
        },
      });
    } catch (error) {
      if (error.message === "ALBUM_NOT_FOUND") {
        return next(new ClientError("Album tidak ditemukan", 404));
      }
      next(error);
    }
  }

  /* === PUT /albums/:id === */
  async putAlbumById(req, res, next) {
    try {
      validateAlbumPayload(req.body);

      const result = await this._service.editAlbumById(req.params.id, req.body);

      if (!result) {
        throw new ClientError("Gagal memperbarui album", 404);
      }

      res.json({
        status: "success",
        message: "Album berhasil diperbarui",
      });
    } catch (error) {
      if (error.message === "ALBUM_NOT_FOUND") {
        return next(new ClientError("Album tidak ditemukan", 404));
      }
      next(
        error instanceof ClientError ? error : new ClientError(error.message),
      );
    }
  }

  /* === DELETE /albums/:id === */
  async deleteAlbumById(req, res, next) {
    try {
      const result = await this._service.deleteAlbumById(req.params.id);

      if (!result) {
        throw new ClientError("Album gagal dihapus", 404);
      }

      res.json({
        status: "success",
        message: "Album berhasil dihapus",
      });
    } catch (error) {
      if (error.message === "ALBUM_NOT_FOUND") {
        return next(new ClientError("Album tidak ditemukan", 404));
      }
      next(error);
    }
  }
}

module.exports = AlbumsHandler;
