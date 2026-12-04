import { useState } from 'react';
import {
  GraduationCap,
  Briefcase,
  Layers,
  Check,
  ChevronDown,
  ChevronUp,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import './EducationExperience.css';

const EducationExperience = () => {
  const [showEarlierEducation, setShowEarlierEducation] = useState(false);
  const [showAllExperience, setShowAllExperience] = useState(false);
  const [expandedRoles, setExpandedRoles] = useState<Record<number, boolean>>({});

  const toggleRoleDetails = (index: number) => {
    setExpandedRoles((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const education = [
    {
      degree: 'Bachelor of Technology in Electrical and Electronics Engineering',
      institution: 'BMS College of Engineering',
      location: 'Bangalore, India',
      period: '2020 - 2024',
      grade: 'CGPA: 9.2/10',
      highlights: [
        'Relevant Coursework: Data Structures, Algorithms, Machine Learning',
        'Active participant in hackathons and technical competitions',
        'Built projects related to computer Vision and Machine Learning',
        'Core member of Robotics club and Pentagram-The Mathematical society',
      ],
    },
    {
      degree: 'Higher Secondary Certificate (HSC - Class XII)',
      institution: 'Kendriya Vidyalaya',
      location: 'Silvassa, DNH',
      period: '2018 - 2020',
      grade: 'Aggregate: 93%',
      highlights: [
        'Participated in SGFI national level chess competitions',
      ],
    },
  ];

  const keySkills = [
    'Python',
    'TypeScript',
    'SQL',
    'AWS',
    'Kafka',
    'PySpark',
    'Airflow',
    'FastAPI',
    'ML',
    'Terraform',
  ];

  const internships = [
    {
      role: 'SDE-2, Hinge Health',
      company: 'Hinge Health',
      location: 'Remote',
      period: 'Jul 2024 - Ongoing',
      type: 'Full-time',
      description:
        'Designed and optimized PySpark pipelines to transform large-scale event data from raw to curated layers, enabling real-time marketing automation via Iterable. Led modernization efforts migrating from monolithic Ruby on Rails to event-driven microservices architecture.',
      responsibilities: [
        'Designed optimized PySpark pipelines transforming large-scale event data for real-time marketing automation via Iterable',
        'Replaced 10-minute batch job (~$600/month) with optimized PySpark streaming, reducing latency by 90% and saving 60% in costs',
        'Built and maintained TypeScript + Nest.js microservice processing 1M+ user events daily from Kafka topics',
        'Orchestrated batch and streaming ETL workflows using Apache Airflow with SLA tracking, retries, and dependency management',
        'Led migration from monolithic Ruby on Rails architecture to scalable, event-driven microservices',
        'Wrote comprehensive unit tests using Pytest for core video processing and batch tracking components',
        'Integrated Kafka event streaming for personalized user updates in Iterable marketing platform',
      ],
      technologies: [
        'PySpark',
        'Kafka',
        'Snowflake',
        'Apache Airflow',
        'AWS',
        'ETL',
        'TypeScript',
        'Nest.js',
        'Iterable',
        'Pytest',
        'Ruby on Rails',
      ],
    },
    {
      role: 'SDE Intern, Hinge Health',
      company: 'Hinge Health',
      location: 'Remote',
      period: 'Aug 2023 - June 2024',
      type: 'Internship',
      description:
        'Developed and maintained FastAPI-based computer vision microservice processing 10,000+ exercise videos weekly for near real-time batch tracking. Architected scalable AWS infrastructure supporting multi-version CV engine deployment with auto-scaling ECS clusters handling up to 500 concurrent jobs during peak loads.',
      responsibilities: [
        'Developed FastAPI-based computer vision microservice processing 10,000+ exercise videos weekly',
        'Integrated third-party CV engine (wrnch) for pose estimation with scalable parallel worker architecture',
        'Architected AWS infrastructure using CloudFormation for multi-version CV engine deployment',
        'Built auto-scaling ECS clusters handling up to 500 concurrent jobs during peak loads',
        'Reduced video processing time through optimized batch sizing and parallel processing',
        'Implemented near real-time batch tracking across AWS ECS environments',
        'Designed scalable worker architecture for efficient video processing pipeline',
      ],
      technologies: [
        'FastAPI',
        'Computer Vision',
        'AWS ECS',
        'Python',
        'Microservices',
        'Docker',
        'CloudFormation',
        'wrnch',
        'Auto-scaling',
      ],
    },
    {
      role: 'R&D Intern, SAMSUNG',
      company: 'SAMSUNG',
      location: 'Bangalore',
      period: 'Dec 2022 - Jun 2023',
      type: 'Internship',
      description:
        'Built a machine learning model to predict the optimal WiFi access point, solving the "sticky band" problem by automatically switching to the best available network. Developed end-to-end solution including Android app for data collection, MongoDB for storage, ETL pipeline for data processing, and Flask API for model deployment.',
      responsibilities: [
        'Built ML model to predict optimal WiFi access points and solve "sticky band" problem',
        'Developed Android application (Java) to scan nearby WiFi networks and push structured signal data to MongoDB in real-time',
        'Designed and implemented backend ETL service to clean and transform raw WiFi scan data',
        'Extracted relevant features and prepared high-quality datasets for model training and inference',
        'Exposed ML model via Flask-based REST API for seamless client integration',
        'Enabled automatic switching to best available network for high-quality connectivity',
      ],
      technologies: [
        'Python',
        'Machine Learning',
        'Flask',
        'REST API',
        'Android',
        'Java',
        'MongoDB',
        'ETL',
        'WiFi Networks',
      ],
    },
    {
      role: 'ML Research Intern',
      company: 'Indian Institute of Science (IISc)',
      location: 'Bangalore',
      period: 'Jun 2023 - Jul 2023',
      type: 'Research Internship',
      description:
        "Research internship at India's premier research institution. Focused on improving auto-encoder algorithms for enhanced accuracy and performance in machine learning applications.",
      responsibilities: [
        'Worked on auto-encoder algorithms to increase accuracy and performance',
        'Conducted research on deep learning architectures and optimization techniques',
        'Experimented with various auto-encoder configurations and hyperparameters',
        'Analyzed model performance and implemented improvements',
      ],
      technologies: [
        'Python',
        'Auto-encoders',
        'Deep Learning',
        'Machine Learning',
        'Research',
        'Neural Networks',
      ],
    },
    {
      role: 'ML Intern',
      company: 'G-KnowMe',
      location: 'Remote',
      period: 'Nov 2022 - Dec 2022',
      type: 'Internship',
      description:
        'Internship opportunity received from KnowMyRecord hackathon project. Focused on building OCR solutions for medical report digitization, extracting structured data from complex medical documents including tables and forms.',
      responsibilities: [
        'Developed OCR module using Tesseract to extract relevant details from medical reports',
        'Specialized in table extraction - preserving exact structure and formatting to Excel sheets',
        'Created Flask REST API for medical report processing with image-to-JSON conversion',
        'Implemented data extraction pipeline for automated medical record digitization',
      ],
      technologies: [
        'Python',
        'Tesseract OCR',
        'Flask',
        'REST API',
        'Medical Data Processing',
        'Table Extraction',
      ],
    },
    {
      role: 'R&D Intern',
      company: 'Dassault Systèmes La Foundation',
      location: 'Bengaluru, Karnataka, India',
      period: 'Mar 2022 - Aug 2022',
      type: 'Hybrid Internship',
      description:
        'First internship through college-company collaboration. Worked on cutting-edge computer vision projects for aquaculture applications, focusing on optimizing object detection models and deploying them on edge devices.',
      responsibilities: [
        'Explored and compared different YOLO models and experimented with CNN-based approaches to optimize object detection performance',
        'Developed and deployed ML models on Raspberry Pi for real-time shrimp identification and disease prediction',
        'Enabled real-time decision-making in aquaculture through edge computing solutions',
        'Conducted performance benchmarking across multiple object detection architectures',
      ],
      technologies: [
        'YOLO',
        'CNN',
        'Python',
        'Raspberry Pi',
        'Computer Vision',
        'Edge Computing',
        'Aquaculture Tech',
      ],
    },
  ];

  const visibleEducation = showEarlierEducation ? education : education.slice(0, 1);
  const visibleInternships = showAllExperience ? internships : internships.slice(0, 3);

  return (
    <section id="internships" className="edu-exp section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Background</span>
          <h2>Education & Experience</h2>
          <p className="section-description">
            My academic background and professional journey.
          </p>
        </div>

        <div className="edu-exp-grid">
          {/* Left Column: Education + Key Skills */}
          <div className="edu-exp-col">
            <div className="col-heading">
              <GraduationCap size={18} className="col-heading-icon" />
              <h3>Education</h3>
            </div>

            <div className="edu-stack">
              {visibleEducation.map((edu, index) => (
                <div key={index} className="edu-card bento-card">
                  <div className="edu-card-top">
                    <div className="edu-title-block">
                      <h4 className="edu-degree">{edu.degree}</h4>
                      <div className="edu-school">
                        <span>{edu.institution}</span>
                        <span className="meta-dot">•</span>
                        <span className="edu-loc">
                          <MapPin size={12} />
                          {edu.location}
                        </span>
                      </div>
                    </div>

                    <div className="edu-meta-right">
                      <span className="period-pill">{edu.period}</span>
                      <span className="edu-grade">{edu.grade}</span>
                    </div>
                  </div>

                  <ul className="edu-highlights">
                    {edu.highlights.map((highlight, idx) => (
                      <li key={idx} className="edu-highlight-item">
                        <Check size={14} className="edu-check" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="toggle-more-btn"
              onClick={() => setShowEarlierEducation((prev) => !prev)}
            >
              {showEarlierEducation ? (
                <>
                  <ChevronUp size={15} />
                  <span>Hide earlier education</span>
                </>
              ) : (
                <>
                  <ChevronDown size={15} />
                  <span>Show earlier education (Class XII)</span>
                </>
              )}
            </button>

            <div className="key-skills-block">
              <div className="key-skills-header">
                <div className="col-heading">
                  <Layers size={18} className="col-heading-icon" />
                  <h3>Key Skills</h3>
                </div>
                <a href="/skills" className="view-all-inline">
                  <span>All skills</span>
                  <ArrowRight size={14} />
                </a>
              </div>

              <div className="key-skills-pills">
                {keySkills.map((skill) => (
                  <span key={skill} className="key-skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Experience Timeline */}
          <div className="edu-exp-col exp-col-bordered">
            <div className="col-heading">
              <Briefcase size={18} className="col-heading-icon" />
              <h3>Experience</h3>
            </div>

            <div className="exp-timeline">
              {visibleInternships.map((item, index) => {
                const isExpanded = Boolean(expandedRoles[index]);
                return (
                  <div key={index} className="exp-timeline-item">
                    <div className="exp-marker" aria-hidden="true">
                      <span className="exp-dot"></span>
                      {index < visibleInternships.length - 1 && <span className="exp-line"></span>}
                    </div>

                    <div className="exp-content">
                      <div className="exp-row-head">
                        <div>
                          <h4 className="exp-role">{item.role}</h4>
                          <div className="exp-subrow">
                            <span>{item.company}</span>
                            <span className="meta-dot">•</span>
                            <span>{item.type}</span>
                            <span className="meta-dot">•</span>
                            <span>{item.location}</span>
                          </div>
                        </div>
                        <span className="exp-period">{item.period}</span>
                      </div>

                      <p className="exp-summary">{item.description}</p>

                      <button
                        type="button"
                        className="exp-details-toggle"
                        onClick={() => toggleRoleDetails(index)}
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp size={14} />
                            <span>Hide details</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown size={14} />
                            <span>Key points & stack</span>
                          </>
                        )}
                      </button>

                      {isExpanded && (
                        <div className="exp-details-panel">
                          <ul className="exp-bullets">
                            {item.responsibilities.map((resp, rIdx) => (
                              <li key={rIdx} className="exp-bullet-item">
                                <Check size={13} className="edu-check" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="exp-tech-tags">
                            {item.technologies.map((tech, tIdx) => (
                              <span key={tIdx} className="badge">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="toggle-more-btn"
              onClick={() => setShowAllExperience((prev) => !prev)}
            >
              {showAllExperience ? (
                <>
                  <ChevronUp size={15} />
                  <span>Show fewer roles</span>
                </>
              ) : (
                <>
                  <ChevronDown size={15} />
                  <span>Show all {internships.length} roles (IISc, G-KnowMe, Dassault)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationExperience;
