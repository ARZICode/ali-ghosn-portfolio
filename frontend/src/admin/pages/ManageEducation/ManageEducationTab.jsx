import Header from '../../../components/admin/Header/Header';
import DataTable from '../../../components/admin/DataTable/DataTable';
import Button from '../../../components/common/Button/Button';

export const EDUCATION_FIELDS = [
  { name: 'institution_en', label: 'Institution (EN)', required: true },
  { name: 'institution_fr', label: 'Institution (FR)', required: true },
  { name: 'degree_en', label: 'Degree (EN)', required: true },
  { name: 'degree_fr', label: 'Degree (FR)', required: true },
  { name: 'field_en', label: 'Field of Study (EN)', required: true },
  { name: 'field_fr', label: 'Field of Study (FR)', required: true },
  { name: 'start_year', label: 'Start Year', type: 'number', required: true },
  { name: 'end_year', label: 'End Year', type: 'number', nullable: true },
  { name: 'sort_order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  { name: 'is_published', label: 'Published', type: 'checkbox', defaultValue: true },
  { name: 'description_en', label: 'Description (EN)', type: 'textarea', rows: 3, fullWidth: true },
  { name: 'description_fr', label: 'Description (FR)', type: 'textarea', rows: 3, fullWidth: true },
];

export default function ManageEducationTab({
  education,
  loading,
  t,
  onAdd,
  onEdit,
  onDelete,
}) {
  return (
    <div>
      <Header
        title="Education"
        subtitle="Academic degrees and university studies."
        actionLabel="+ Add Education"
        onAction={onAdd}
      />
      <DataTable
        loading={loading}
        rows={education}
        columns={[
          { key: 'degree_en', label: 'Degree (EN)' },
          { key: 'field_en', label: 'Field (EN)' },
          { key: 'institution_en', label: 'Institution (EN)' },
          {
            key: 'years',
            label: 'Years',
            render: (row) => `${row.start_year} — ${row.end_year || 'Present'}`,
          },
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