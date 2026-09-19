export default function Pagination({ page, setPage }) {
  return (
    <div className="flex justify-center items-center gap-4 my-6">
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="
          px-4 py-2 rounded
          bg-card text-text
          hover:bg-accent hover:text-bg
          disabled:opacity-50
          transition
        "
      >
        Prev
      </button>

      <span className="text-text text-lg">
        Page {page}
      </span>

      <button
        onClick={() => setPage(page + 1)}
        className="
          px-4 py-2 rounded
          bg-card text-text
          hover:bg-accent hover:text-bg
          transition
        "
      >
        Next
      </button>
    </div>
  );
}