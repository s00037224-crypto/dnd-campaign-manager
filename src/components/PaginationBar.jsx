import { Pagination } from "react-bootstrap";

export default function PaginationBar({
  currentPage,
  totalPages,
  onPageChange,
}) {
  return (
    <Pagination className="justify-content-center align-items-center mt-4">
      <Pagination.Prev
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      />
      <Pagination.Item disabled>
        Pagina {currentPage} di {totalPages}
      </Pagination.Item>
      <Pagination.Next
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      />
    </Pagination>
  );
}
