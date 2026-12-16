export function sendNotFound(_request, response) {
  response.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: 'Route not found',
    },
  });
}

/**
 * Express recognizes error handlers by their four arguments. Avoid returning
 * stack traces and internal exception messages to public website visitors.
 */
export function handleError(error, _request, response, next) {
  if (response.headersSent) {
    return next(error);
  }

  const status =
    Number.isInteger(error.status) && error.status >= 400 && error.status < 500
      ? error.status
      : 500;

  if (status === 500) {
    console.error(error);
  }

  response.status(status).json({
    error: {
      code: status === 500 ? 'INTERNAL_ERROR' : 'BAD_REQUEST',
      message: status === 500 ? 'Unexpected server error' : 'Invalid request',
    },
  });
}
