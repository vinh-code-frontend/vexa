export const getSubmissionError = (error: unknown): Error => {
  if (error instanceof Error && 'response' in error) {
    const response = error.response;
    if (typeof response === 'object' && response !== null && 'data' in response) {
      const responseData = response.data;
      if (
        typeof responseData === 'object' &&
        responseData !== null &&
        'message' in responseData &&
        typeof responseData.message === 'string'
      ) {
        return new Error(responseData.message);
      }
    }
  }

  return error instanceof Error ? error : new Error(String(error));
};
