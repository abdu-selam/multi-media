export const isNumber = (input: unknown): boolean => {
  if (typeof input === "number") {
    return !Number.isNaN(input)
  };

  if (typeof input !== "string")
    return false

  const value = input.trim()
  if (!value) {
    return false;
  }


  const processing = Number(value);
  return !Number.isNaN(processing);
};
