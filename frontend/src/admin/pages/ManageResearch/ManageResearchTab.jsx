import Header from '../../../components/admin/Header/Header';
import DataTable from '../../../components/admin/DataTable/DataTable';
import Button from '../../../components/common/Button/Button';

export const RESEARCH_FIELDS = [
  { name: 'title_en', label: 'Title (EN)', required: true },
  { name: 'title_fr', label: 'Title (FR)', required: true },
  { name: 'institution_en', label: 'Institution (EN)' },
  { name: 'institution_fr', label: 'Institution (FR)' },
  { name: 'year', label: 'Year', type: 'number', nullable: true },
  { name: 'document_url', label: 'Document URL', type: 'url' },
  { name: 'sort_order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  { name: 'is_published', label: 'Published', type: 'checkbox', defaultValue: true },
  { name: 'abstract_en', label: 'Abstract (EN)', type: 'textarea', rows: 4, required: true, fullWidth: true },
  { name: 'abstract_fr', label: 'Abstract (FR)', type: 'textarea', rows: 4, required: true, fullWidth: true },
  { name: 'keywords_en', label: 'Keywords (EN)', type: 'array', rows: 2, fullWidth: true },
  { name: 'keywords_fr', label: 'Keywords (FR)', type: 'array', rows: 2, fullWidth: true },
];

export default function ManageResearchTab({
  research,
  loading,
  t,
  onAdd,
  onEdit,
  onDelete,
}) {
  return (
    <div>
      <Header
        title="Research"
        subtitle="Publications, thesis work, and analytical investigations."
        actionLabel="+ Add Research"
        onAction={onAdd}
      />
      <DataTable
        loading={loading}
        rows={research}
        columns={[
          { key: 'title_en', label: 'Title (EN)' },
          { key: 'institution_en', label: 'Institution (EN)' },
          { key: 'year', label: 'Year' },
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