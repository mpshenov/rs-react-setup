import { useSearchParams } from 'react-router-dom';

export function usePagination(pageNumber: number) {
  const [, setSearchParams] = useSearchParams();

  const goToPage = (page: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('page', String(page));
      return next;
    });
  };

  const handleNextPage = () => goToPage(pageNumber + 1);
  const handlePrevPage = () => goToPage(Math.max(1, pageNumber - 1));

  return { handleNextPage, handlePrevPage, goToPage };
}
