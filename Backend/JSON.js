export const jsonResponse = (res, response) => {
  res.json(response);
};

export const jsonResponseWithError = (res, message) => {
  jsonResponse(res, { success: false, error: message });
};
