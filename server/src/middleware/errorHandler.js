const errorHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);

  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ success: false, message: "Malformed JSON request body" });
  }

  if (error.name === "ValidationError") {
    const errors = Object.fromEntries(Object.entries(error.errors).map(([field, item]) => [field, item.message]));
    return res.status(400).json({ success: false, message: "Validation failed", errors });
  }

  if (error.name === "CastError") {
    return res.status(400).json({ success: false, message: `Invalid ${error.path}` });
  }

  console.error(error);
  return res.status(500).json({ success: false, message: "Internal server error" });
};

export default errorHandler;
