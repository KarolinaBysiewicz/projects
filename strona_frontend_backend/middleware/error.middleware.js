module.exports = (err, req, res, next) => {
  console.error(err.stack); // logujemy błąd w konsoli

  res.status(500).json({
    error: "Wystąpił błąd serwera",
    details: err.message
  });
};