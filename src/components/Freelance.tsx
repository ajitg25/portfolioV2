import { useState } from 'react';
import {
  Terminal,
  Bot,
  ShieldCheck,
  CloudCog,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import './Freelance.css';

interface FreelanceProject {
  name: string;
  tagline: string;
  /** The system as a few steps, shown as a small flow on the card. */
  flow: string[];
  type: string;
  icon: React.ReactNode;
  description: string;
  technologies: string[];
  achievements: string[];
}

const Freelance = () => {
  const projects: FreelanceProject[] = [
    {
      name: 'SightShark User Registration System',
      tagline: 'Signs up an agency and spins up its own web app, on its own cloud stack, automatically.',
      flow: [
        'Agency signs up',
        'OAuth and JWT',
        'Terraform builds its cloud stack',
        'Cloud Build deploys the app',
        'Its own web app is live',
      ],
      type: 'Cloud Infrastructure & Multi-Tenant SaaS',
      icon: <CloudCog size={13} />,
      description:
        'Architected and developed a comprehensive FastAPI-based multi-tenant SaaS backend for agency signup, user management, and automated infrastructure provisioning. The system handles OAuth authentication (Google/Facebook), JWT-based auth, and programmatically provisions per-agency GCP infrastructure using Terraform. Built complete IaC automation: agency signup triggers Terraform to create isolated VPCs, Cloud SQL instances, Artifact Registry, Cloud Run services, Secret Manager, and IAM configurations. Implemented Cloud Build CI/CD pipeline for containerized deployments to Cloud Run with Artifact Registry integration. Features include service account validation, email recovery flows, GCS uploads, Alembic migrations, and comprehensive logging.',
      technologies: [
        'FastAPI',
        'Terraform',
        'GCP Cloud Run',
        'Cloud SQL MySQL',
        'OAuth 2.0',
        'JWT',
        'Cloud Build',
        'Artifact Registry',
        'Secret Manager',
        'Alembic',
        'Docker',
      ],
      achievements: [
        'Built multi-tenant SaaS with programmatic per-agency infrastructure provisioning via Terraform',
        'Automated complete GCP stack creation: VPC, Cloud SQL, Cloud Run, IAM, networking per agency',
        'Implemented OAuth flows (Google/Facebook) with JWT authentication and password recovery',
        'Created Cloud Build CI/CD pipeline: build → Artifact Registry → Cloud Run deployment',
        'Designed terraform.py service for on-demand infra provisioning with state management in GCS',
      ],
    },
    {
      name: 'Agency Portal Backend',
      tagline: 'The API behind an agency portal for clients, credentials and scheduled reports.',
      flow: ['Portal request', 'FastAPI service', 'Scheduled job', 'BigQuery', 'Export to Cloud Storage'],
      type: 'Microservices & Analytics',
      icon: <BarChart3 size={13} />,
      description:
        'Built a scalable FastAPI microservice powering an agency admin portal for managing clients, credentials, report scheduling, and BI connector integrations. Architected modular REST API with SQLAlchemy ORM + MySQL (Cloud SQL), Alembic migrations, and comprehensive Google Cloud integrations (BigQuery for analytics, Cloud Storage for exports, Secret Manager for credentials). Implemented JWT-based authentication with OAuth social login (Google/Facebook via Authlib), rate limiting with slowapi. Deployed as containerized service to Cloud Run with Terraform-managed infrastructure (cloud_run.tf), Artifact Registry for images, and Cloud Build CI/CD pipeline. Features dynamic CORS, session middleware, and Cloud Run Jobs for long-running operations.',
      technologies: [
        'FastAPI',
        'SQLAlchemy',
        'MySQL',
        'BigQuery',
        'Cloud Storage',
        'Secret Manager',
        'APScheduler',
        'Authlib',
        'Terraform',
        'Cloud Run',
        'Alembic',
        'Docker',
      ],
      achievements: [
        'Built modular FastAPI microservice with dozens of routers for agency/client/connector management',
        'Integrated BigQuery analytics, Cloud Storage exports, and Secret Manager for secure credentials',
        'Implemented JWT + OAuth social login (Authlib) with rate limiting and session management',
        'Designed background job system: APScheduler + threaded queue + Cloud Run Jobs for heavy tasks',
        'Automated deployment: Docker → Cloud Build → Artifact Registry → Cloud Run via Terraform',
      ],
    },
    {
      name: 'SQL Migration Tool',
      tagline: 'A secure service for running SQL migrations across clients and environments.',
      flow: ['Upload SQL', 'JWT and RBAC check', 'Validate script', 'Run on DEV, QA or PROD', 'Audit log'],
      type: 'Backend & Security',
      icon: <ShieldCheck size={13} />,
      description:
        'Developed a comprehensive NestJS-based backend service for managing SQL migration workflows across multiple clients, services, environments (DEV, QA, PROD), and databases. Implemented JWT authentication with granular Role-Based Access Control (RBAC) ensuring users can only upload and execute SQL scripts on authorized client/database/environment combinations. Features include SQL validation for security and compatibility (BigQuery restrictions), GitHub integration for version control and rollback, comprehensive audit logging, and Swagger/OpenAPI documentation. Built with modular architecture using TypeORM, custom NestJS guards, and Docker support.',
      technologies: [
        'NestJS',
        'TypeORM',
        'JWT',
        'RBAC',
        'PostgreSQL',
        'GitHub API',
        'Docker',
        'Swagger/OpenAPI',
        'Security',
      ],
      achievements: [
        'Implemented granular RBAC with JWT - users scoped to specific clients/databases/environments',
        'Built secure SQL upload & execution with validation and PROD environment protection',
        'Integrated GitHub for version control, audit trails, and rollback capabilities',
        'Designed modular architecture: auth, client, service, database, environment, upload modules',
        'Created comprehensive API documentation with Swagger and full audit logging',
      ],
    },
    {
      name: 'Dashboard Validator',
      tagline: 'Reads inventory dashboards from email and checks them against the database.',
      flow: ['Email arrives', 'Vision extracts metrics', 'Validate against MySQL', 'Report sent'],
      type: 'AI & Automation',
      icon: <Bot size={13} />,
      description:
        'Built an end-to-end AI-powered automation system that extracts inventory metrics from email dashboard images, validates against database records, and generates reports for stakeholders. The tool monitors Gmail for specific sender emails, downloads dashboard attachments, uses OpenAI Vision API to extract structured JSON metrics (on-hand quantity, allocated stock, valuation, cost), validates extracted data against AWS MySQL database, and generates validation reports. Deployed on AWS EC2 with cron scheduling (every 6 hours) for continuous automated monitoring.',
      technologies: [
        'Python',
        'OpenAI API',
        'Gmail API',
        'AWS EC2',
        'AWS RDS MySQL',
        'Cron',
        'OAuth 2.0',
        'GPG Encryption',
      ],
      achievements: [
        'Automated email → extract → validate → store → report lifecycle using AI',
        'Implemented OpenAI Vision for image-to-structured-data extraction',
        'Built modular architecture: gmail.py, text.py, connection.py, main.py',
        'Deployed production-ready system on AWS EC2 with secure credential management',
        'Enabled CI/CD deployment using SSH keys and Git-based deploys',
      ],
    },
    {
      name: 'Database Migration System',
      tagline: 'Commit a SQL file and it deploys itself to the right database.',
      flow: ['Commit .sql file', 'Repository dispatch', 'Central workflow', 'Applied to the database'],
      type: 'DevOps & Automation',
      icon: <Terminal size={13} />,
      description:
        'Developed an automated database migration system using GitHub Actions that streamlines SQL deployment workflows. SQL developers commit .sql scripts to their repository within the queries folder, which triggers a central repository workflow via repository_dispatch events. The system listens for trigger-central-repository-workflow events and automatically applies SQL scripts to respective databases(BigQuery, Postgres, MySQL) using project-specific credentials, eliminating manual deployment processes.',
      technologies: [
        'GitHub Actions',
        'CI/CD',
        'SQL',
        'DevOps',
        'Automation',
        'Repository Dispatch',
      ],
      achievements: [
        'Automated database migration workflow using GitHub Actions',
        'Implemented central repository pattern with repository_dispatch triggers',
        'Enabled secure, automated SQL script deployment with project-specific credentials',
        'Streamlined developer workflow - commit SQL scripts and auto-deploy',
      ],
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="freelance" className="freelance section">
      <div className="container">
        <header className="page-header">
          <span className="section-eyebrow">Freelance</span>
          <h1 className="page-title">What I build for clients</h1>
          <p className="section-description">
            Backend and cloud systems for teams and agencies. Client names stay private. Open a
            project for the details.
          </p>
        </header>

        <div className="freelance-list">
          {projects.map((project, index) => {
            const isOpen = openIndex === index;
            return (
              <article
                key={project.name}
                className={`freelance-card bento-card${isOpen ? ' is-open' : ''}`}
              >
                <div className="freelance-main">
                  <div className="freelance-intro">
                    <span className="freelance-type-pill">
                      {project.icon}
                      <span>{project.type}</span>
                    </span>
                    <h3 className="freelance-name">{project.name}</h3>
                    <p className="freelance-tagline">{project.tagline}</p>
                    <div className="freelance-technologies">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ol className="flow" aria-label={`How ${project.name} works`}>
                    {project.flow.map((step, i) => (
                      <li
                        key={step}
                        className={`flow-step${i === project.flow.length - 1 ? ' is-last' : ''}`}
                      >
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="freelance-actions">
                  <button
                    type="button"
                    className="freelance-toggle"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    <span>{isOpen ? 'Hide details' : 'Details'}</span>
                  </button>
                </div>

                {isOpen && (
                  <div className="freelance-details">
                    <p>{project.description}</p>
                    <ul>
                      {project.achievements.map((achievement) => (
                        <li key={achievement}>
                          <CheckCircle2 size={14} className="freelance-check" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Freelance;
