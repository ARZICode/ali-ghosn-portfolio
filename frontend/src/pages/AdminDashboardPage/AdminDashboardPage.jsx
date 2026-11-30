import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { toDateInputValue } from '../../utils/formatDate';
import { getProfile, updateProfile } from '../../services/profileService';
import {
  createExperience,
  deleteExperience,
  getAllExperiences,
  updateExperience,
} from '../../services/experienceService';
import {
  createEducation,
  deleteEducation,
  getAllEducation,
  updateEducation,
} from '../../services/educationService';
import {
  createSkill,
  createSkillCategory,
  deleteSkill,
  deleteSkillCategory,
  getGroupedSkills,
  updateSkill,
  updateSkillCategory,
} from '../../services/skillService';
import {
  createCertification,
  deleteCertification,
  getAllCertifications,
  updateCertification,
} from '../../services/certificationService';
import {
  createResearch,
  deleteResearch,
  getAllResearch,
  updateResearch,
} from '../../services/researchService';
import {
  createProject,
  deleteProject,
  getAllProjects,
  updateProject,
} from '../../services/projectService';
import {
  deleteMessage,
  getAllMessages,
  markMessageRead,
} from '../../services/messageService';
import AdminLayout from '../../components/layout/AdminLayout/AdminLayout';
import AdminForm from '../../admin/components/AdminForm/AdminForm';
import ConfirmDialog from '../../admin/components/ConfirmDialog/ConfirmDialog';
import Modal from '../../components/common/Modal/Modal';
import OverviewTab from '../../admin/pages/Dashboard/OverviewTab';
import ManageProfileTab from '../../admin/pages/ManageProfile/ManageProfileTab';
import ManageExperienceTab, { EXPERIENCE_FIELDS } from '../../admin/pages/ManageExperience/ManageExperienceTab';
import ManageEducationTab, { EDUCATION_FIELDS } from '../../admin/pages/ManageEducation/ManageEducationTab';
import ManageSkillsTab, {
  SKILL_CATEGORY_FIELDS,
  getSkillItemFields,
} from '../../admin/pages/ManageSkills/ManageSkillsTab';
import ManageCertificationsTab, {
  CERTIFICATION_FIELDS,
} from '../../admin/pages/ManageCertifications/ManageCertificationsTab';
import ManageResearchTab, { RESEARCH_FIELDS } from '../../admin/pages/ManageResearch/ManageResearchTab';
import ManageProjectsTab, { PROJECT_FIELDS } from '../../admin/pages/ManageProjects/ManageProjectsTab';
import ManageMessagesTab from '../../admin/pages/ManageMessages/ManageMessagesTab';
import './AdminDashboardPage.css';

const ADMIN_BASE = import.meta.env.VITE_ADMIN_PATH || '/ag-portal-9x2';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { token, user, logout } = useAuth();
  const { t } = useLanguage();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [banner, setBanner] = useState(null);

  const [profile, setProfile] = useState(null);
  const [experiences, setExperiences] = useState([]);
  const [education, setEducation] = useState([]);
  const [categories, setCategories] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [research, setResearch] = useState([]);
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);

  const [modalState, setModalState] = useState({
    open: false,
    entity: '',
    record: null,
  });
  const [saving, setSaving] = useState(false);

  const [confirmState, setConfirmState] = useState({
    open: false,
    entity: '',
    record: null,
    deleting: false,
  });

  const loadAllAdminData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [
        profRes,
        expRes,
        eduRes,
        skillsRes,
        certRes,
        researchRes,
        projRes,
        msgRes,
      ] = await Promise.all([
        getProfile(),
        getAllExperiences({ includeUnpublished: true }),
        getAllEducation({ includeUnpublished: true }),
        getGroupedSkills({ includeUnpublished: true }),
        getAllCertifications({ includeUnpublished: true }),
        getAllResearch({ includeUnpublished: true }),
        getAllProjects({ includeUnpublished: true }),
        getAllMessages(token),
      ]);

      setProfile(profRes?.data?.profile || null);
      setExperiences(expRes?.data?.experiences || []);
      setEducation(eduRes?.data?.education || []);
      setCategories(skillsRes?.data?.categories || []);
      setCertifications(certRes?.data?.certifications || []);
      setResearch(researchRes?.data?.research || []);
      setProjects(projRes?.data?.projects || []);
      setMessages(msgRes?.data?.messages || []);
    } catch (err) {
      setBanner({ type: 'error', text: err.message || 'Failed to load admin data.' });
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadAllAdminData();
  }, [loadAllAdminData]);

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.is_read).length,
    [messages]
  );

  const flatSkills = useMemo(
    () =>
      categories.flatMap((cat) =>
        (cat.skills || []).map((s) => ({
          ...s,
          category_name: `${cat.name_en} / ${cat.name_fr}`,
        }))
      ),
    [categories]
  );

  const skillItemFields = useMemo(
    () => getSkillItemFields(categories),
    [categories]
  );

  const navSections = [
    { key: 'dashboard', label: t.admin.tabs.dashboard },
    { key: 'profile', label: t.admin.tabs.profile },
    { key: 'experiences', label: t.admin.tabs.experiences, badgeCount: experiences.length },
    { key: 'education', label: t.admin.tabs.education, badgeCount: education.length },
    { key: 'skills', label: t.admin.tabs.skills, badgeCount: flatSkills.length },
    { key: 'certifications', label: t.admin.tabs.certifications, badgeCount: certifications.length },
    { key: 'research', label: t.admin.tabs.research, badgeCount: research.length },
    { key: 'projects', label: t.admin.tabs.projects, badgeCount: projects.length },
    { key: 'messages', label: t.admin.tabs.messages, badgeCount: unreadCount },
  ];

  const openModal = (entity, record = null) => {
    setModalState({ open: true, entity, record });
  };

  const closeModal = () => {
    if (!saving) {
      setModalState({ open: false, entity: '', record: null });
    }
  };

  const handleProfileSave = async (payload) => {
    setSaving(true);
    setBanner(null);
    try {
      const res = await updateProfile(payload, token);
      setProfile(res?.data?.profile || payload);
      setBanner({ type: 'success', text: 'Profile updated successfully.' });
    } finally {
      setSaving(false);
    }
  };

  const handleUploadedFile = (fieldKey, url, successText) => {
    setProfile((prev) => ({ ...(prev || {}), [fieldKey]: url }));
    setBanner({ type: 'success', text: successText });
  };

  const handleEntitySubmit = async (payload) => {
    const { entity, record } = modalState;
    setSaving(true);
    setBanner(null);

    try {
      if (entity === 'experience') {
        if (record?.id) await updateExperience(record.id, payload, token);
        else await createExperience(payload, token);
      } else if (entity === 'education') {
        if (record?.id) await updateEducation(record.id, payload, token);
        else await createEducation(payload, token);
      } else if (entity === 'skillCategory') {
        if (record?.id) await updateSkillCategory(record.id, payload, token);
        else await createSkillCategory(payload, token);
      } else if (entity === 'skillItem') {
        const normalized = { ...payload, category_id: Number(payload.category_id) };
        if (record?.id) await updateSkill(record.id, normalized, token);
        else await createSkill(normalized, token);
      } else if (entity === 'certification') {
        if (record?.id) await updateCertification(record.id, payload, token);
        else await createCertification(payload, token);
      } else if (entity === 'research') {
        if (record?.id) await updateResearch(record.id, payload, token);
        else await createResearch(payload, token);
      } else if (entity === 'project') {
        if (record?.id) await updateProject(record.id, payload, token);
        else await createProject(payload, token);
      }

      await loadAllAdminData();
      setModalState({ open: false, entity: '', record: null });
      setBanner({ type: 'success', text: 'Saved successfully.' });
    } finally {
      setSaving(false);
    }
  };

  const requestDelete = (entity, record) => {
    setConfirmState({ open: true, entity, record, deleting: false });
  };

  const handleConfirmDelete = async () => {
    const { entity, record } = confirmState;
    if (!record?.id) return;

    setConfirmState((prev) => ({ ...prev, deleting: true }));
    setBanner(null);

    try {
      if (entity === 'experience') await deleteExperience(record.id, token);
      else if (entity === 'education') await deleteEducation(record.id, token);
      else if (entity === 'skillCategory') await deleteSkillCategory(record.id, token);
      else if (entity === 'skillItem') await deleteSkill(record.id, token);
      else if (entity === 'certification') await deleteCertification(record.id, token);
      else if (entity === 'research') await deleteResearch(record.id, token);
      else if (entity === 'project') await deleteProject(record.id, token);
      else if (entity === 'message') await deleteMessage(record.id, token);

      await loadAllAdminData();
      setConfirmState({ open: false, entity: '', record: null, deleting: false });
      setBanner({ type: 'success', text: 'Deleted successfully.' });
    } catch (err) {
      setConfirmState((prev) => ({ ...prev, deleting: false }));
      setBanner({ type: 'error', text: err.message || 'Delete failed.' });
    }
  };

  const handleToggleMessageRead = async (msg) => {
    try {
      await markMessageRead(msg.id, !msg.is_read, token);
      await loadAllAdminData();
    } catch (err) {
      setBanner({ type: 'error', text: err.message || 'Could not update message.' });
    }
  };

  const getModalConfig = () => {
    const { entity, record } = modalState;
    if (entity === 'experience') {
      return {
        title: record ? 'Edit Experience' : 'Add Experience',
        fields: EXPERIENCE_FIELDS,
        initialValues: record
          ? {
              ...record,
              start_date: toDateInputValue(record.start_date),
              end_date: toDateInputValue(record.end_date),
            }
          : { is_published: true, sort_order: 0 },
      };
    }
    if (entity === 'education') {
      return {
        title: record ? 'Edit Education' : 'Add Education',
        fields: EDUCATION_FIELDS,
        initialValues: record || { is_published: true, sort_order: 0 },
      };
    }
    if (entity === 'skillCategory') {
      return {
        title: record ? 'Edit Skill Category' : 'Add Skill Category',
        fields: SKILL_CATEGORY_FIELDS,
        initialValues: record || { is_published: true, sort_order: 0 },
      };
    }
    if (entity === 'skillItem') {
      return {
        title: record ? 'Edit Skill' : 'Add Skill',
        fields: skillItemFields,
        initialValues: record || {
          category_id: categories[0]?.id || '',
          is_published: true,
          sort_order: 0,
        },
      };
    }
    if (entity === 'certification') {
      return {
        title: record ? 'Edit Certification' : 'Add Certification',
        fields: CERTIFICATION_FIELDS,
        initialValues: record
          ? { ...record, issue_date: toDateInputValue(record.issue_date) }
          : { is_published: true, sort_order: 0 },
      };
    }
    if (entity === 'research') {
      return {
        title: record ? 'Edit Research' : 'Add Research',
        fields: RESEARCH_FIELDS,
        initialValues: record || { is_published: true, sort_order: 0 },
      };
    }
    if (entity === 'project') {
      return {
        title: record ? 'Edit Project' : 'Add Project',
        fields: PROJECT_FIELDS,
        initialValues: record || { is_published: true, sort_order: 0 },
      };
    }
    return { title: '', fields: [], initialValues: {} };
  };

  const modalConfig = getModalConfig();

  return (
    <AdminLayout
      sections={navSections}
      activeSection={activeTab}
      onSelectSection={setActiveTab}
      adminEmail={user?.email || ''}
      onExitAdmin={() => navigate('/')}
      onLogout={() => {
        logout();
        navigate(`${ADMIN_BASE}/login`, { replace: true });
      }}
    >
      {banner && (
        <div
          className={
            banner.type === 'success' ? 'status-success adm-banner' : 'status-error adm-banner'
          }
        >
          {banner.text}
        </div>
      )}

      {activeTab === 'dashboard' && (
        <OverviewTab
          experiencesCount={experiences.length}
          educationCount={education.length}
          skillsCount={flatSkills.length}
          categoriesCount={categories.length}
          researchCount={research.length}
          certificationsCount={certifications.length}
          projectsCount={projects.length}
          unreadMessagesCount={unreadCount}
          totalMessagesCount={messages.length}
          onSelectTab={setActiveTab}
        />
      )}

      {activeTab === 'profile' && (
        <ManageProfileTab
          profile={profile}
          token={token}
          saving={saving}
          onSaveProfile={handleProfileSave}
          onUploadedFile={handleUploadedFile}
        />
      )}

      {activeTab === 'experiences' && (
        <ManageExperienceTab
          experiences={experiences}
          loading={loading}
          t={t}
          onAdd={() => openModal('experience')}
          onEdit={(row) => openModal('experience', row)}
          onDelete={(row) => requestDelete('experience', row)}
        />
      )}

      {activeTab === 'education' && (
        <ManageEducationTab
          education={education}
          loading={loading}
          t={t}
          onAdd={() => openModal('education')}
          onEdit={(row) => openModal('education', row)}
          onDelete={(row) => requestDelete('education', row)}
        />
      )}

      {activeTab === 'skills' && (
        <ManageSkillsTab
          categories={categories}
          flatSkills={flatSkills}
          loading={loading}
          t={t}
          onAddCategory={() => openModal('skillCategory')}
          onEditCategory={(row) => openModal('skillCategory', row)}
          onDeleteCategory={(row) => requestDelete('skillCategory', row)}
          onAddSkill={() => openModal('skillItem')}
          onEditSkill={(row) => openModal('skillItem', row)}
          onDeleteSkill={(row) => requestDelete('skillItem', row)}
        />
      )}

      {activeTab === 'certifications' && (
        <ManageCertificationsTab
          certifications={certifications}
          loading={loading}
          t={t}
          onAdd={() => openModal('certification')}
          onEdit={(row) => openModal('certification', row)}
          onDelete={(row) => requestDelete('certification', row)}
        />
      )}

      {activeTab === 'research' && (
        <ManageResearchTab
          research={research}
          loading={loading}
          t={t}
          onAdd={() => openModal('research')}
          onEdit={(row) => openModal('research', row)}
          onDelete={(row) => requestDelete('research', row)}
        />
      )}

      {activeTab === 'projects' && (
        <ManageProjectsTab
          projects={projects}
          loading={loading}
          t={t}
          onAdd={() => openModal('project')}
          onEdit={(row) => openModal('project', row)}
          onDelete={(row) => requestDelete('project', row)}
        />
      )}

      {activeTab === 'messages' && (
        <ManageMessagesTab
          messages={messages}
          loading={loading}
          t={t}
          onToggleRead={handleToggleMessageRead}
          onDelete={(row) => requestDelete('message', row)}
        />
      )}

      <Modal
        open={modalState.open}
        title={modalConfig.title}
        onClose={closeModal}
      >
        <AdminForm
          fields={modalConfig.fields}
          initialValues={modalConfig.initialValues}
          onSubmit={handleEntitySubmit}
          onCancel={closeModal}
          submitLabel={t.common.save || 'Save'}
          submitting={saving}
        />
      </Modal>

      <ConfirmDialog
        open={confirmState.open}
        title="Confirm Deletion"
        message="Are you sure you want to delete this item? This action cannot be undone."
        confirmLabel={t.common.delete || 'Delete'}
        loading={confirmState.deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!confirmState.deleting) {
            setConfirmState({ open: false, entity: '', record: null, deleting: false });
          }
        }}
      />
    </AdminLayout>
  );
}