import Header from '../../../components/admin/Header/Header';
import StatCard from '../../../components/admin/StatCard/StatCard';

export default function OverviewTab({
  experiencesCount,
  educationCount,
  skillsCount,
  categoriesCount,
  researchCount,
  certificationsCount,
  projectsCount,
  unreadMessagesCount,
  totalMessagesCount,
  onSelectTab,
}) {
  return (
    <div>
      <Header
        title="Portfolio Overview"
        subtitle="Manage bilingual English & French content and visitor inquiries."
      />
      <div className="adm-stats-grid">
        <StatCard
          label="Experiences"
          value={experiencesCount}
          onClick={() => onSelectTab('experiences')}
        />
        <StatCard
          label="Education"
          value={educationCount}
          onClick={() => onSelectTab('education')}
        />
        <StatCard
          label="Skills"
          value={skillsCount}
          hint={`${categoriesCount} categories`}
          onClick={() => onSelectTab('skills')}
        />
        <StatCard
          label="Research"
          value={researchCount}
          onClick={() => onSelectTab('research')}
        />
        <StatCard
          label="Certifications"
          value={certificationsCount}
          onClick={() => onSelectTab('certifications')}
        />
        <StatCard
          label="Projects"
          value={projectsCount}
          onClick={() => onSelectTab('projects')}
        />
        <StatCard
          label="Unread Messages"
          value={unreadMessagesCount}
          hint={`${totalMessagesCount} total`}
          onClick={() => onSelectTab('messages')}
        />
      </div>
    </div>
  );
}