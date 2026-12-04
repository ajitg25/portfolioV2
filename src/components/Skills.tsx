import { Code2, Layers, Database, Cpu } from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: <Code2 size={18} />,
      skills: ['Python', 'TypeScript', 'C++', 'SQL', 'Terraform'],
    },
    {
      title: 'Frameworks',
      icon: <Layers size={18} />,
      skills: [
        'Nest.js',
        'FastAPI',
        'Next.js',
        'Flask',
        'Pytest',
        'Pydantic',
        'SQLAlchemy',
        'TypeORM',
        'Alembic',
      ],
    },
    {
      title: 'Databases',
      icon: <Database size={18} />,
      skills: ['MySQL', 'Postgres', 'MongoDB', 'BigQuery'],
    },
    {
      title: 'Tools & Technologies',
      icon: <Cpu size={18} />,
      skills: [
        'AWS',
        'GCP',
        'Databricks',
        'PySpark',
        'Airflow',
        'Kafka',
        'Kubernetes',
        'Docker',
        'Git',
        'GitHub Actions',
        'DataDog',
        'Cloud Run',
        'Cloud Build',
        'OAuth 2.0 / JWT',
        'OpenAI API',
      ],
    },
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Skills</span>
          <h2>Technical Skills</h2>
          <p className="section-description">Technologies and tools I work with</p>
        </div>

        <div className="skills-grid grid grid-2">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category bento-card">
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-title">{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-badge badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
