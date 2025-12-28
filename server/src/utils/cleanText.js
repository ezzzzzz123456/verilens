export const cleanText = (text) => {
  return text
    .replace(/http\S+/g, "")
    .replace(/\s+/g, " ")
    .trim();
};
