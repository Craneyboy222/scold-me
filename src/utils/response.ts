export const sendSuccessResponse = (res, data, message = 'Success') => {
  res.status(200).json({
    status: 'success',
    message,
    data
  });
};

export const sendErrorResponse = (res, error, statusCode = 500) => {
  res.status(statusCode).json({
    status: 'error',
    message: error.message || 'Internal Server Error',
  });
};