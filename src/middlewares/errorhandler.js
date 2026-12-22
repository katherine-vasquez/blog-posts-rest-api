// PostgreSQL error codes caused by invalid client input.
// https://www.postgresql.org/docs/current/errcodes-appendix.html
const CLIENT_ERRORS = {
  "22001": "A value is too long",
  "22003": "A number is out of range",
  "22P02": "A value has an invalid format",
  "23502": "A required field is missing",
  "23503": "The referenced author or post does not exist",
  "23505": "Email already exists"
};

function errorHandler(err, req, res, next) {
  if (CLIENT_ERRORS[err.code]) {
    return res.status(400).json({ message: CLIENT_ERRORS[err.code] });
  }

  const status = err.status || 500;

  if (status >= 500) {
    console.error("ERROR:", err);
    return res.status(status).json({ message: "Internal server error" });
  }

  res.status(status).json({ message: err.message });
}

module.exports = errorHandler;
