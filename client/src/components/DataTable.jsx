import Button from './Button';

// columns: [{ key, header, render?(row) }]. Optional server pagination via page/limit/total/onPage.
export default function DataTable({ columns, rows, loading, empty = 'Nothing here yet.', page, limit, total, onPage }) {
  const pages = total && limit ? Math.max(Math.ceil(total / limit), 1) : 1;
  return (
    <div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>{columns.map((c) => <th key={c.key}>{c.header}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row._id || i}>
                {columns.map((c) => <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="table-empty muted">{loading ? 'Loading…' : empty}</p>}
      </div>
      {onPage && (
        <div className="pager">
          <span className="caption muted">Page {page} of {pages} · {total} total</span>
          <div className="toolbar">
            <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</Button>
            <Button variant="secondary" size="sm" disabled={page >= pages} onClick={() => onPage(page + 1)}>Next</Button>
          </div>
        </div>
      )}
    </div>
  );
}
