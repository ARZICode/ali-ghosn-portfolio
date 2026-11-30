import Header from '../../../components/admin/Header/Header';
import DataTable from '../../../components/admin/DataTable/DataTable';
import Button from '../../../components/common/Button/Button';

export default function ManageMessagesTab({
  messages,
  loading,
  t,
  onToggleRead,
  onDelete,
}) {
  return (
    <div>
      <Header
        title="Contact Messages"
        subtitle="Inquiries submitted via the bilingual portfolio contact form."
      />
      <DataTable
        loading={loading}
        rows={messages}
        emptyMessage="No messages received yet."
        columns={[
          {
            key: 'sender_name',
            label: 'Sender',
            render: (row) => (
              <div>
                <strong>{row.sender_name}</strong>
                <div style={{ fontSize: '0.82rem' }}>{row.sender_email}</div>
              </div>
            ),
          },
          { key: 'subject', label: 'Subject' },
          { key: 'message', label: 'Message' },
          {
            key: 'is_read',
            label: 'Status',
            render: (row) => (
              <span className="badge">{row.is_read ? 'Read' : 'Unread'}</span>
            ),
          },
        ]}
        renderActions={(row) => (
          <>
            <Button size="sm" variant="secondary" onClick={() => onToggleRead(row)}>
              {row.is_read ? 'Mark Unread' : 'Mark Read'}
            </Button>
            <Button size="sm" variant="danger" onClick={() => onDelete(row)}>
              {t.common.delete}
            </Button>
          </>
        )}
      />
    </div>
  );
}