export const getPagination = (currentPage: number, pagesCount: number) => {
  if (pagesCount <= 1) return ["1"];
  if (pagesCount <= 4) return [...Array(pagesCount)].map((_, i) => `${i + 1}`);

  if (currentPage < 4 && currentPage < pagesCount - 1) {
    return ["1", "2", "3", "...", `${pagesCount}`];
  } else if (currentPage >= 4 && currentPage < pagesCount - 2) {
    return [
      "1",
      "...",
      `${currentPage - 1}`,
      `${currentPage}`,
      `${currentPage + 1}`,
      "...",
      `${pagesCount}`,
    ];
  } else {
    return [
      "1",
      "...",
      `${pagesCount - 2}`,
      `${pagesCount - 1}`,
      `${pagesCount}`,
    ];
  }
};
