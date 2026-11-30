import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { portfolioApi } from '../../services/api';
import MainLayout from '../../components/layout/MainLayout/MainLayout';
import Hero from '../../components/portfolio/Hero/Hero';
import About from '../../components/portfolio/About/About';
import Experience from '../../components/portfolio/Experience/Experience';
import Achievements from '../../components/portfolio/Achievements/Achievements';
import Education from '../../components/portfolio/Education/Education';
import Skills from '../../components/portfolio/Skills/Skills';
import Research from '../../components/portfolio/Research/Research';
import Certifications from '../../components/portfolio/Certifications/Certifications';
import Projects from '../../components/portfolio/Projects/Projects';
import Contact from '../../components/portfolio/Contact/Contact';
import './HomePage.css';

export default function HomePage() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [state, setState] = useState({
    loading: true,
    error: '',
    profile: null,
    experiences: [],
    education: [],
    categories: [],
    research: [],
    certifications: [],
    projects: [],
  });

  useEffect(() => {
    let active = true;

    const loadPortfolio = async () => {
      try {
        const [
          profileRes,
          expRes,
          eduRes,
          skillsRes,
          researchRes,
          certRes,
          projRes,
        ] = await Promise.all([
          portfolioApi.getProfile(),
          portfolioApi.getExperiences(),
          portfolioApi.getEducation(),
          portfolioApi.getSkills(),
          portfolioApi.getResearch(),
          portfolioApi.getCertifications(),
          portfolioApi.getProjects(),
        ]);

        if (!active) return;

        setState({
          loading: false,
          error: '',
          profile: profileRes?.data?.profile || null,
          experiences: expRes?.data?.experiences || [],
          education: eduRes?.data?.education || [],
          categories: skillsRes?.data?.categories || [],
          research: researchRes?.data?.research || [],
          certifications: certRes?.data?.certifications || [],
          projects: projRes?.data?.projects || [],
        });
      } catch (err) {
        if (!active) return;
        setState((prev) => ({
          ...prev,
          loading: false,
          error: err.message || t.common.loadError,
        }));
      }
    };

    loadPortfolio();
    return () => {
      active = false;
    };
  }, [t.common.loadError]);

  return (
    <MainLayout
      profile={state.profile}
      onOpenAdmin={() => navigate('/admin/login')}
    >
      <div className="home-page">
        <Hero
          profile={state.profile}
          loading={state.loading}
          error={state.error}
        />
        <About
          profile={state.profile}
          loading={state.loading}
          error={state.error}
        />
        <Experience
          items={state.experiences}
          loading={state.loading}
          error={state.error}
        />
        <Achievements
          experiences={state.experiences}
          loading={state.loading}
          error={state.error}
        />
        <Education
          items={state.education}
          loading={state.loading}
          error={state.error}
        />
        <Skills
          categories={state.categories}
          loading={state.loading}
          error={state.error}
        />
        <Research
          items={state.research}
          loading={state.loading}
          error={state.error}
        />
        <Certifications
          items={state.certifications}
          loading={state.loading}
          error={state.error}
        />
        <Projects
          items={state.projects}
          loading={state.loading}
          error={state.error}
        />
        <Contact profile={state.profile} />
      </div>
    </MainLayout>
  );
}
