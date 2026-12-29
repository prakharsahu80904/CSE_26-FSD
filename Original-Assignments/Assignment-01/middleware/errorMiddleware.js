function notFoundHandler(req, res) {
    res.status(404).json({
        success: false,
        error: `Route not found: ${req.method} ${req.originalUrl}`
    });
}

function errorHandler(err, req, res, next) {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            success: false,
            error: "Malformed JSON in request body."
        });
    }

    const status = err.status || err.statusCode || 500;
    const message = status >= 500 ? "Internal server error." : err.message;

    return res.status(status).json({
        success: false,
        error: message
    });
}

module.exports = {
    notFoundHandler,
    errorHandler
};
