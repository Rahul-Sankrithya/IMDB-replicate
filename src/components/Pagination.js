import { useCallback, useEffect, useState } from "react";

const Pagination = ({ onPageChange }) => {
  const totalPages = 200;
  const maxVisiblePages = 10;

  const [pages, setPages] = useState([]);
  const [activePage, setActivePage] = useState(1);

  const getPages = useCallback((totalPages, maxVisiblePages, activePage) => {
    const maxPages =
      totalPages > maxVisiblePages ? maxVisiblePages : totalPages;
    const startingPage =
      activePage + maxPages > totalPages
        ? totalPages - maxPages + 1
        : activePage;
    return [...Array(maxPages)].map((_, idx) => {
      return startingPage + idx;
    });
  }, []);

  useEffect(() => {
    const newPages = getPages(totalPages, maxVisiblePages, activePage);
    setPages(newPages);
  }, [activePage]);

  const changePage = useCallback(
    (e) => {
      let selectedPage = 0;
      if (e.target.dataset.id === "prev") {
        selectedPage = activePage - 1;
      } else if (e.target.dataset.id === "next") {
        selectedPage = activePage + 1;
      } else {
        selectedPage = Number(e.target.dataset.id);
      }
      setActivePage(selectedPage);
      onPageChange(selectedPage);
    },
    [activePage, onPageChange]
  );
  return (
    <div className="page-wrapper">
      <button
        className="pagebutton prev"
        data-id="prev"
        disabled={activePage === 1}
        onClick={changePage}
      >
        PREV
      </button>
      {pages.map((page) => (
        <button
          className={`pagebutton ${activePage === page ? "active" : ""}`}
          data-id={page}
          onClick={changePage}
        >
          {page}
        </button>
      ))}
      <button
        className="pagebutton next"
        disabled={activePage === totalPages}
        data-id="next"
        onClick={changePage}
      >
        NEXT
      </button>
    </div>
  );
};

export default Pagination;
