export const formatPrice = (price) => {
  if (price === null || price === undefined) return "";

  return price.toLocaleString("ko-KR");
};
