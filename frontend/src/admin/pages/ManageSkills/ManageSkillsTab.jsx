import Header from '../../../components/admin/Header/Header';
import DataTable from '../../../components/admin/DataTable/DataTable';
import Button from '../../../components/common/Button/Button';

export const SKILL_CATEGORY_FIELDS = [
  { name: 'name_en', label: 'Category Name (EN)', required: true },
  { name: 'name_fr', label: 'Category Name (FR)', required: true },
  { name: 'sort_order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  { name: 'is_published', label: 'Published', type: 'checkbox', defaultValue: true },
];

export function getSkillItemFields(categories) {
  return [
    {
      name: 'category_id',
      label: 'Skill Category',
      type: 'select',
      required: true,
      options: categories.map((cat) => ({
        value: cat.id,
        label: `${cat.name_en} (${cat.name_fr})`,
      })),
    },
    { name: 'name_en', label: 'Skill Name (EN)', required: true },
    { name: 'name_fr', label: 'Skill Name (FR)', required: true },
    { name: 'sort_order', label: 'Sort Order', type: 'number', defaultValue: 0 },
    { name: 'is_published', label: 'Published', type: 'checkbox', defaultValue: true },
  ];
}

export default function ManageSkillsTab({
  categories,
  flatSkills,
  loading,
  t,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
  onAddSkill,
  onEditSkill,
  onDeleteSkill,
}) {
  return (
    <div>
      <Header
        title="Skills & Categories"
        subtitle="Manage skill categories and individual analytical competencies."
        actionLabel="+ Add Skill"
        onAction={onAddSkill}
      >
        <Button size="sm" variant="secondary" onClick={onAddCategory}>
          + Add Category
        </Button>
      </Header>

      <h3 className="adm-sub-heading">Categories</h3>
      <DataTable
        loading={loading}
        rows={categories}
        columns={[
          { key: 'name_en', label: 'Name (EN)' },
          { key: 'name_fr', label: 'Name (FR)' },
          {
            key: 'count',
            label: 'Skills',
            render: (row) => (row.skills ? row.skills.length : 0),
          },
        ]}
        renderActions={(row) => (
          <>
            <Button size="sm" variant="secondary" onClick={() => onEditCategory(row)}>
              {t.common.edit}
            </Button>
            <Button size="sm" variant="danger" onClick={() => onDeleteCategory(row)}>
              {t.common.delete}
            </Button>
          </>
        )}
      />

      <h3 className="adm-sub-heading" style={{ marginTop: '28px' }}>
        Skill Items
      </h3>
      <DataTable
        loading={loading}
        rows={flatSkills}
        columns={[
          { key: 'name_en', label: 'Skill (EN)' },
          { key: 'name_fr', label: 'Skill (FR)' },
          { key: 'category_name', label: 'Category' },
        ]}
        renderActions={(row) => (
          <>
            <Button size="sm" variant="secondary" onClick={() => onEditSkill(row)}>
              {t.common.edit}
            </Button>
            <Button size="sm" variant="danger" onClick={() => onDeleteSkill(row)}>
              {t.common.delete}
            </Button>
          </>
        )}
      />
    </div>
  );
}