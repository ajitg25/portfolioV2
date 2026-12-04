import { Terminal, Bot, ShieldCheck, CloudCog, BarChart3, CheckCircle2 } from 'lucide-react';
import './Freelance.css';

interface FreelanceProject {
  name: string;
  client: string;
  type: string;
  icon: React.ReactNode;
  description: string;
  technologies: string[];
  achievements: string[];
}

const Freelance = () => {
  const projects: FreelanceProject[] = [
    {
      name: 'Database Migration System',
      client: 'Prowiz (Remote)',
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
    {
      name: 'Dashboard Validator',
      client: 'Prowiz (Remote)',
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
      name: 'SQL Migration Tool',
      client: 'Prowiz (Remote)',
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
      name: 'SightShark User Registration System',
      client: 'Prowiz (Remote)',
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
      client: 'Prowiz (Remote)',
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
  ];

  return (
    <section id="freelance" className="freelance section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Client Work</span>
          <h2>Freelance Projects</h2>
          <p className="section-description">Professional client work and custom solutions</p>
        </div>

        <div className="freelance-grid grid grid-2">
          {projects.map((project, index) => (
            <div key={index} className="freelance-card bento-card">
              <div className="freelance-card-top">
                <span className="freelance-type-pill">
                  {project.icon}
                  <span>{project.type}</span>
                </span>
                <span className="freelance-client-tag">{project.client}</span>
              </div>

              <h3 className="freelance-name">{project.name}</h3>
              <p className="freelance-description">{project.description}</p>

              <div className="freelance-technologies">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="badge">
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="freelance-achievements">
                {project.achievements.map((achievement, idx) => (
                  <li key={idx} className="freelance-achievement-item">
                    <CheckCircle2 size={14} className="freelance-check" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Freelance;
