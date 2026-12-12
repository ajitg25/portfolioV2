import './Skills.css';

interface SkillsProps {
  /** Render inside another page: no page padding, smaller heading. */
  embedded?: boolean;
}

const Skills = ({ embedded = false }: SkillsProps) => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['Python', 'TypeScript', 'C++', 'SQL', 'Terraform'],
    },
    {
      title: 'Frameworks',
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
      skills: ['MySQL', 'Postgres', 'MongoDB', 'BigQuery'],
    },
    {
      title: 'Tools & Cloud',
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
    <section id="skills" className={`skills${embedded ? ' skills-embedded' : ' section'}`}>
      <div className="container">
        <div className="section-header">
          <h2>Technical skills</h2>
          <p className="section-description">Technologies and tools I work with</p>
        </div>

        <ul className="skills-rows">
          {skillCategories.map((category) => (
            <li key={category.title} className="skills-row">
              <h3 className="category-title">{category.title}</h3>
              <ul className="skill-items">
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
