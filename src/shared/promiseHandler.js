
export const promiseHandler = async ({ promise, logErr = false }) => {
  try {
    const response = await promise;
    return [response, undefined];
  } catch (err) {
    const data = err?.response?.data ?? undefined;
    const error = {
      message: data?.message
        ? data?.message.charAt(0) + data?.message.slice(1).toLowerCase()
        : "Oop! ha ocurrido un error",
    };
    if (logErr) {
      console.table({
        errorType: typeof error,
        message: error.message,
        name: error.name,
      });
    }

    return [undefined, error];
  }
};
