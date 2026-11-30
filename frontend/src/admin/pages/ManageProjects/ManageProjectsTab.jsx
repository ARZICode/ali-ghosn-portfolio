import Header from '../../../components/admin/Header/Header';
import DataTable from '../../../components/admin/DataTable/DataTable';
import Button from '../../../components/common/Button/Button';

export const PROJECT_FIELDS = [
  { name: 'slug', label: 'Slug (URL identifier)', required: true },
  { name: 'category', label: 'Category' },
  { name: 'title_en', label: 'Title (EN)', required: true },
  { name: 'title_fr', label: 'Title (FR)', required: true },
  { name: 'summary_en', label: 'Summary (EN)', type: 'textarea', rows: 2, required: true, fullWidth: true },
  { name: 'summary_fr', label: 'Summary (FR)', type: 'textarea', rows: 2, required: true, fullWidth: true },
  { name: 'description_en', label: 'Full Description (EN)', type: 'textarea', rows: 4, fullWidth: true },
  { name: 'description_fr', label: 'Full Description (FR)', type: 'textarea', rows: 4, fullWidth: true },
  { name: 'methods_tools', label: 'Methods & Tools', type: 'array', rows: 2, fullWidth: true },
  { name: 'image_url', label: 'Cover Image URL', type: 'url' },
  { name: 'live_url', label: 'External / Paper URL', type: 'url' },
  { name: 'sort_order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  { name: 'is_published', label: 'Published', type: 'checkbox', defaultValue: true },
];

export default function ManageProjectsTab({
  projects,
  loading,
  t,
  onAdd,
  onEdit,
  onDelete,
}) {
  return (
    <div>
      <Header
        title="Projects"
        subtitle="Analytical method validations and technical projects."
        actionLabel="+ Add Project"
        onAction={onAdd}
      />
      <DataTable
        loading={loading}
        rows={projects}
        columns={[
          { key: 'title_en', label: 'Title (EN)' },
          { key: 'slug', label: 'Slug' },
          { key: 'category', label: 'Category' },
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