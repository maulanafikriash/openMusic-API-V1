require("dotenv").config();
const express = require("express");

const albumsRoutes = require("./routes/albums");
const songsRoutes = require("./routes/songs");
const ClientError = require("./exceptions/ClientError");

const app = express();
app.use(express.json());

/* === ROUTES === */
app.use("/albums", albumsRoutes);
app.use("/songs", songsRoutes);

/* === 404 HANDLER ==== */
app.use((req, res) => {
  res.status(404).json({
    status: "fail",
    message: "Resource tidak ditemukan",
  });
});

/* === ERROR HANDLING === */
app.use((err, req, res, next) => {
  if (err instanceof ClientError) {
    return res.status(err.statusCode).json({
      status: "fail",
      message: err.message,
    });
  }

  console.error(err);
  return res.status(500).json({
    status: "error",
    message: "Terjadi kesalahan pada server",
  });
});

/* === SERVER === */
const host = process.env.HOST;
const port = process.env.PORT;

app.listen(port, host, () => {
  console.log(`Server berjalan pada http://${host}:${port}`);
});
