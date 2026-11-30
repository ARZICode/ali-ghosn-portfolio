import Loader from '../../common/Loader/Loader';
import './DataTable.css';

export default function DataTable({
  columns = [],
  rows = [],
  rowKey = 'id',
  loading = false,
  emptyMessage = 'No records found.',
  renderActions = null,
}) {
  if (loading) {
    return <Loader compact />;
  }

  if (!Array.isArray(rows) || rows.length === 0) {
    return <div className="adm-table-empty">{emptyMessage}</div>;
  }

  return (
    <div className="adm-table-wrap">
      <table className="adm-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} style={col.width ? { width: col.width } : undefined}>
                {col.label}
              </th>
            ))}
            {renderActions && <th className="adm-table-actions-col">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const key = row?.[rowKey] ?? index;
            return (
              <tr key={key}>
                {columns.map((col) => {
                  const content = col.render
                    ? col.render(row, index)
                    : row?.[col.key] ?? '—';
                  return <td key={col.key}>{content}</td>;
                })}
                {renderActions && (
                  <td className="adm-table-actions-cell">
                    <div className="adm-table-actions">{renderActions(row, index)}</div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}