import Header from '../../../components/admin/Header/Header';
import AdminForm from '../../components/AdminForm/AdminForm';
import ImageUploader from '../../components/ImageUploader/ImageUploader';

const PROFILE_FIELDS = [
  { name: 'full_name', label: 'Full Name', required: true },
  { name: 'email', label: 'Public Email', type: 'email', required: true },
  { name: 'title_en', label: 'Title (EN)', required: true },
  { name: 'title_fr', label: 'Title (FR)', required: true },
  { name: 'location_en', label: 'Location (EN)' },
  { name: 'location_fr', label: 'Location (FR)' },
  { name: 'phone', label: 'Phone' },
  { name: 'linkedin_url', label: 'LinkedIn URL', type: 'url' },
  {
    name: 'summary_en',
    label: 'Summary (EN)',
    type: 'textarea',
    rows: 4,
    required: true,
    fullWidth: true,
  },
  {
    name: 'summary_fr',
    label: 'Summary (FR)',
    type: 'textarea',
    rows: 4,
    required: true,
    fullWidth: true,
  },
];

export default function ManageProfileTab({
  profile,
  token,
  saving,
  onSaveProfile,
  onUploadedFile,
}) {
  return (
    <div>
      <Header
        title="Profile & Files"
        subtitle="Update bilingual profile information, avatar photo, and CV PDF."
      />
      <div className="adm-uploaders-grid">
        <ImageUploader
          label="Profile Avatar (JPG / PNG / WebP)"
          endpoint="/profile/avatar"
          fieldName="avatar"
          accept="image/jpeg,image/png,image/webp"
          token={token}
          currentUrl={profile?.profile_image_url || profile?.avatar_url || ''}
          isImage={true}
          onUploaded={(url) => onUploadedFile('profile_image_url', url, 'Avatar updated.')}
        />
        <ImageUploader
          label="Curriculum Vitae (PDF)"
          endpoint="/profile/cv"
          fieldName="cv"
          accept="application/pdf"
          token={token}
          currentUrl={profile?.cv_url || ''}
          isImage={false}
          onUploaded={(url) => onUploadedFile('cv_url', url, 'CV PDF updated.')}
        />
      </div>

      <AdminForm
        title="Bilingual Profile Details"
        fields={PROFILE_FIELDS}
        initialValues={profile || {}}
        onSubmit={onSaveProfile}
        submitLabel="Save Profile"
        submitting={saving}
      />
    </div>
  );
}