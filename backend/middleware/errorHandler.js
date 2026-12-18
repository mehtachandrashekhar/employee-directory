const errorHandler = (err, req, res, next) => {
    const statusCode = err.name === 'ValidationError' ? 400 : (res.statusCode >= 400 ? res.statusCode : 500);
    res.status(statusCode);
    res.json({
      message: statusCode === 500 ? 'An unexpected server error occurred.' : err.message,
    });
  };

  module.exports = errorHandler;
