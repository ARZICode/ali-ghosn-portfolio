import { toDateInputValue } from '../../../utils/formatDate';
import Header from '../../../components/admin/Header/Header';
import DataTable from '../../../components/admin/DataTable/DataTable';
import Button from '../../../components/common/Button/Button';

export const EXPERIENCE_FIELDS = [
  { name: 'company_en', label: 'Company / Lab (EN)', required: true },
  { name: 'company_fr', label: 'Company / Lab (FR)', required: true },
  { name: 'role_en', label: 'Role (EN)', required: true },
  { name: 'role_fr', label: 'Role (FR)', required: true },
  { name: 'location_en', label: 'Location (EN)' },
  { name: 'location_fr', label: 'Location (FR)' },
  { name: 'start_date', label: 'Start Date', type: 'date', required: true },
  { name: 'end_date', label: 'End Date', type: 'date' },
  { name: 'is_current', label: 'Currently Working Here', type: 'checkbox' },
  { name: 'is_published', label: 'Published', type: 'checkbox', defaultValue: true },
  { name: 'sort_order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  {
    name: 'responsibilities_en',
    label: 'Responsibilities (EN)',
    type: 'array',
    rows: 3,
    fullWidth: true,
  },
  {
    name: 'responsibilities_fr',
    label: 'Responsibilities (FR)',
    type: 'array',
    rows: 3,
    fullWidth: true,
  },
  {
    name: 'achievements_en',
    label: 'Achievements (EN)',
    type: 'array',
    rows: 3,
    fullWidth: true,
  },
  {
    name: 'achievements_fr',
    label: 'Achievements (FR)',
    type: 'array',
    rows: 3,
    fullWidth: true,
  },
];

export default function ManageExperienceTab({
  experiences,
  loading,
  t,
  onAdd,
  onEdit,
  onDelete,
}) {
  return (
    <div>
      <Header
        title="Experiences"
        subtitle="Laboratory, quality control, and analytical roles."
        actionLabel="+ Add Experience"
        onAction={onAdd}
      />
      <DataTable
        loading={loading}
        rows={experiences}
        columns={[
          { key: 'role_en', label: 'Role (EN)' },
          { key: 'company_en', label: 'Company (EN)' },
          {
            key: 'period',
            label: 'Period',
            render: (row) =>
              `${toDateInputValue(row.start_date)} — ${
                row.is_current ? 'Present' : toDateInputValue(row.end_date)
              }`,
          },
          {
            key: 'is_published',
            label: 'Status',
            render: (row) => (row.is_published ? 'Published' : 'Draft'),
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