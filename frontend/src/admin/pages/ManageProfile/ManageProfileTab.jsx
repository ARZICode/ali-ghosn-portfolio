import { useEffect, useState } from 'react';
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

const unwrapProfile = (raw) => {
  if (!raw || typeof raw !== 'object') return {};
  const data =
    raw?.data?.data?.profile ||
    raw?.data?.profile ||
    raw?.profile ||
    raw?.data ||
    raw;

  if (!data || typeof data !== 'object') return {};

  return {
    full_name: data.full_name ?? '',
    email: data.email ?? data.public_email ?? '',
    title_en: data.title_en ?? '',
    title_fr: data.title_fr ?? '',
    location_en: data.location_en ?? '',
    location_fr: data.location_fr ?? '',
    phone: data.phone ?? '',
    linkedin_url: data.linkedin_url ?? '',
    summary_en: data.summary_en ?? '',
    summary_fr: data.summary_fr ?? '',
    profile_image_url: data.profile_image_url ?? data.avatar_url ?? '',
    cv_url: data.cv_url ?? '',
  };
};

export default function ManageProfileTab({
  profile,
  token,
  saving,
  onSaveProfile,
  onUploadedFile,
}) {
  const [cachedProfile, setCachedProfile] = useState(() => unwrapProfile(profile));

  useEffect(() => {
    const incoming = unwrapProfile(profile);
    const hasValues = Object.values(incoming).some((v) => v !== '');
    if (hasValues) {
      setCachedProfile((prev) => ({
        ...prev,
        ...incoming,
      }));
    }
  }, [profile]);

  const handleSave = async (payload) => {
    const result = await onSaveProfile(payload);
    const saved = unwrapProfile(result);

    setCachedProfile((prev) => ({
      ...prev,
      ...payload,
      ...Object.fromEntries(
        Object.entries(saved).filter(([, v]) => v !== undefined && v !== null)
      ),
    }));

    return result;
  };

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
          currentUrl={cachedProfile?.profile_image_url || ''}
          isImage={true}
          onUploaded={(url) => {
            setCachedProfile((prev) => ({ ...prev, profile_image_url: url }));
            onUploadedFile('profile_image_url', url, 'Avatar updated.');
          }}
        />
        <ImageUploader
          label="Curriculum Vitae (PDF)"
          endpoint="/profile/cv"
          fieldName="cv"
          accept="application/pdf"
          token={token}
          currentUrl={cachedProfile?.cv_url || ''}
          isImage={false}
          onUploaded={(url) => {
            setCachedProfile((prev) => ({ ...prev, cv_url: url }));
            onUploadedFile('cv_url', url, 'CV PDF updated.');
          }}
        />
      </div>

      <AdminForm
        title="Bilingual Profile Details"
        fields={PROFILE_FIELDS}
        initialValues={cachedProfile}
        onSubmit={handleSave}
        submitLabel="Save Profile"
        submitting={saving}
      />
    </div>
  );
}