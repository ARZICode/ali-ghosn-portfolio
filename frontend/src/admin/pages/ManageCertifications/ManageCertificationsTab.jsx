import { toDateInputValue } from '../../../utils/formatDate';
import Header from '../../../components/admin/Header/Header';
import DataTable from '../../../components/admin/DataTable/DataTable';
import Button from '../../../components/common/Button/Button';

export const CERTIFICATION_FIELDS = [
  { name: 'title_en', label: 'Title (EN)', required: true },
  { name: 'title_fr', label: 'Title (FR)', required: true },
  { name: 'issuer_en', label: 'Issuer (EN)', required: true },
  { name: 'issuer_fr', label: 'Issuer (FR)', required: true },
  { name: 'issue_date', label: 'Issue Date', type: 'date' },
  { name: 'credential_id', label: 'Credential ID' },
  { name: 'credential_url', label: 'Credential URL', type: 'url', fullWidth: true },
  { name: 'sort_order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  { name: 'is_published', label: 'Published', type: 'checkbox', defaultValue: true },
  { name: 'description_en', label: 'Description (EN)', type: 'textarea', rows: 3, fullWidth: true },
  { name: 'description_fr', label: 'Description (FR)', type: 'textarea', rows: 3, fullWidth: true },
];

export default function ManageCertificationsTab({
  certifications,
  loading,
  t,
  onAdd,
  onEdit,
  onDelete,
}) {
  return (
    <div>
      <Header
        title="Certifications"
        subtitle="ISO standards, quality training, and credentials."
        actionLabel="+ Add Certification"
        onAction={onAdd}
      />
      <DataTable
        loading={loading}
        rows={certifications}
        columns={[
          { key: 'title_en', label: 'Title (EN)' },
          { key: 'issuer_en', label: 'Issuer (EN)' },
          {
            key: 'issue_date',
            label: 'Issue Date',
            render: (row) => toDateInputValue(row.issue_date) || '—',
          },
          { key: 'credential_id', label: 'Credential ID' },
        ]}
        renderActions={(row) => (
          <>
            <Button size="sm" variant="secondary" onClick={() => onEdit(row)}>
              {t.common.edit}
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