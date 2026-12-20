/**
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * ====================================
 * Update ANY section of your research portfolio by editing this single file.
 * No HTML or CSS edits are required for routine CV, publication, project, or stat updates.
 *
 * Last verified against:
 *  - Md_Musa_Haque_CV.pdf (latest uploaded CV)
 *  - Google Scholar: https://scholar.google.com/citations?user=ogv4OrIAAAAJ&hl=en
 *  - ORCID: https://orcid.org/0009-0001-0872-6581
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Md Musa Haque",
    monogram: "M",
    role: "PhD Student in Computer Science & Engineering",
    tagline: "Artificial Intelligence · Machine Learning · Robotics · Healthcare Data Science",
    affiliation: "Wright State University, Dayton, OH, USA",
    location: "Los Angeles, CA · Dayton, OH, USA",
    address: "345 S Alexandria Ave, Los Angeles, CA 90020",
    email: "haque.36@wright.edu",
    phone: "+1 213-887-3098",
    avatar: "assets/profile-picture.png",
    cvUrl: "assets/Md_Musa_Haque_CV.pdf",
    cvFilename: "Md_Musa_Haque_CV.pdf",
    statusBadge: "PhD Researcher · Wright State University",
    bio: "Interdisciplinary researcher pursuing a PhD in Computer Science & Engineering at Wright State University, combining a background in Mechatronics Engineering and Management Information Systems with applied Data Science. My work bridges explainable AI, predictive healthcare analytics, medical imaging, intelligent robotics, and IoT security—turning complex real-world datasets and cyber-physical systems into trustworthy decision-support solutions.",
    highlights: [
      "AI in Healthcare",
      "Explainable ML",
      "Robotics & Exoskeletons",
      "Neural Networks",
      "Data Science",
      "Knowledge Engineering"
    ],
    socialLinks: [
      {
        label: "Google Scholar",
        url: "https://scholar.google.com/citations?user=ogv4OrIAAAAJ&hl=en",
        icon: "scholar",
        handle: "ogv4OrIAAAAJ"
      },
      {
        label: "ORCID",
        url: "https://orcid.org/0009-0001-0872-6581",
        icon: "orcid",
        handle: "0009-0001-0872-6581"
      },
      {
        label: "Web of Science",
        url: "https://www.webofscience.com/wos/author/record/QBA-8537-2026",
        icon: "wos",
        handle: "QBA-8537-2026"
      },
      {
        label: "ResearchGate",
        url: "https://www.researchgate.net/profile/Md_Musa_Haque",
        icon: "researchgate",
        handle: "Md_Musa_Haque"
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/mmhaque-ds",
        icon: "linkedin",
        handle: "in/mmhaque-ds"
      }
    ]
  },

  /**
   * VERIFIED STATISTICS
   * Source: Google Scholar (live verified) & Md_Musa_Haque_CV.pdf.
   * Note: Google Scholar does not offer a public CORS-enabled JSON API for client-side sites.
   * Clicking "Sync Live (ORCID/OpenAlex)" optionally refreshes public Crossref/OpenAlex works
   * count in-browser when available, and falls back gracefully to these verified values.
   */
  stats: {
    lastUpdated: "December 2026",
    sourceNote: "Citations & publications verified via Google Scholar (ogv4OrIAAAAJ). Peer-review count deduplicates one repeated journal entry in the uploaded CV (25 unique; 27 raw line sum).",
    openalexAuthorId: "", // Optional: add OpenAlex ID (e.g., "A50...") for live citation sync
    orcidId: "0009-0001-0872-6581",
    items: [
      {
        id: "citations",
        label: "Total Citations",
        value: 82,
        suffix: "",
        detail: "h-index: 6 · i10-index: 5",
        source: "Google Scholar",
        accent: "cyan"
      },
      {
        id: "publications",
        label: "Total Publications",
        value: 14,
        suffix: "",
        detail: "Verified Scholar works (16 on RG)",
        source: "Google Scholar",
        accent: "violet"
      },
      {
        id: "reviews",
        label: "Peer Review Certificates",
        value: 25,
        suffix: "",
        detail: "Across 11 academic journals",
        source: "Latest CV (deduplicated)",
        accent: "emerald"
      },
      {
        id: "editorial",
        label: "Editorial Board Memberships",
        value: 2,
        suffix: "",
        detail: "Healthcare & Medical journals",
        source: "Latest CV",
        accent: "magenta"
      }
    ],
    citationTimeline: [
      { year: "2022", count: 0 },
      { year: "2023", count: 0 },
      { year: "2024", count: 13 },
      { year: "2025", count: 46 },
      { year: "2026", count: 23 }
    ]
  },

  /**
   * 7 CORE RESEARCH DOMAINS (used by the interactive 3D constellation canvas)
   */
  domains: [
    {
      id: "ai",
      label: "Artificial Intelligence",
      short: "AI",
      color: "#22d3ee",
      description: "Trustworthy decision support, autonomous agents, and hybrid reasoning across healthcare and engineering."
    },
    {
      id: "ml",
      label: "Machine Learning",
      short: "ML",
      color: "#818cf8",
      description: "Predictive modeling, SHAP explainability, AutoML, and clinical risk stratification."
    },
    {
      id: "nn",
      label: "Neural Networks",
      short: "Neural Nets",
      color: "#c084fc",
      description: "Deep learning, CNNs, U-Net & DeepLab segmentation for brain MRI and diagnostic imaging."
    },
    {
      id: "robotics",
      label: "Robotics",
      short: "Robotics",
      color: "#34d399",
      description: "Lower-limb exoskeletons, pandemic service robotics, embedded sensors, and intelligent control."
    },
    {
      id: "healthcare",
      label: "AI in Healthcare",
      short: "Health AI",
      color: "#f472b6",
      description: "Hospital readmissions, diabetes, mental health, esophageal cancer, liver cirrhosis, and genomics."
    },
    {
      id: "datascience",
      label: "Data Science",
      short: "Data Science",
      color: "#fbbf24",
      description: "Big data pipelines (Spark, Kafka, Snowflake), statistical modeling, and HIPAA/GDPR-compliant analytics."
    },
    {
      id: "knowledge",
      label: "Knowledge Engineering",
      short: "Knowledge Eng.",
      color: "#38bdf8",
      description: "Structured biomedical ontologies, semantic interoperability, and auditable clinical knowledge graphs."
    }
  ],

  /**
   * SKILLS SECTION (strictly grounded in Md_Musa_Haque_CV.pdf)
   */
  skillCategories: [
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      icon: "brain",
      accent: "cyan",
      summary: "End-to-end supervised learning, MLOps tracking, and interpretable modeling.",
      skills: ["AutoML", "Scikit-Learn", "MLflow", "Model Registry", "Feature Store", "Predictive Analytics", "Explainable AI (SHAP)", "Statistical Modeling"]
    },
    {
      id: "dl-nn",
      title: "Deep Learning & Neural Networks",
      icon: "network",
      accent: "violet",
      summary: "Neural architectures for image classification and biomedical segmentation.",
      skills: ["TensorFlow", "CNN", "Image Classification", "Medical Image Segmentation", "U-Net", "DeepLab", "Computer Vision"]
    },
    {
      id: "data-science",
      title: "Data Science & Analytics",
      icon: "chart",
      accent: "amber",
      summary: "Large-scale data engineering, privacy-aware healthcare analytics, and BI storytelling.",
      skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Plotly", "Power BI", "Tableau", "Looker", "Grafana", "Kibana", "Data Studio", "Datadog", "MS Excel"]
    },
    {
      id: "programming",
      title: "Programming Languages",
      icon: "code",
      accent: "emerald",
      summary: "Core languages spanning scientific computing, embedded control, and web interfaces.",
      skills: ["Python", "C", "C++", "JavaScript", "R", "SAS", "SQL", "T-SQL", "HTML", "CSS"]
    },
    {
      id: "robotics",
      title: "Robotics & Intelligent Systems",
      icon: "robot",
      accent: "teal",
      summary: "Mechatronics foundation from actuation and CAD to PLC/SCADA automation.",
      skills: ["Robotics", "Sensors & Actuators", "Motors", "Embedded Systems", "Instrumentation", "PLC / HMI / SCADA", "PID Control Systems", "Industrial Automation", "SolidWorks", "CATIA", "AutoCAD", "GD&T"]
    },
    {
      id: "research",
      title: "Research Skills",
      icon: "microscope",
      accent: "magenta",
      summary: "Academic publishing, peer review across 11 journals, and engineering simulation.",
      skills: ["Peer Review (25+ Certs)", "Editorial Board Review", "Scientific Writing", "Experimental Design", "MATLAB / Simulink", "ANSYS", "System Modeling & Simulation", "HIPAA & GDPR Compliance"]
    },
    {
      id: "tools",
      title: "Tools, Frameworks & Technologies",
      icon: "layers",
      accent: "indigo",
      summary: "Cloud schedulers, distributed data lakes, databases, and collaborative version control.",
      skills: ["Hadoop", "Apache Spark", "Kafka", "Snowflake", "BigQuery", "Databricks", "Data Lake", "Apache Airflow", "AWS S3", "AWS EMR", "AWS Glue", "AWS Lambda", "MySQL", "SSIS", "Jupyter Notebook", "Git", "GitHub", "SVN", "Jira", "CNC & Hydraulics"]
    }
  ],

  /**
   * RESEARCH & ENGINEERING PROJECTS
   * Strictly grounded in CV thesis & verified published research studies.
   */
  projects: [
    {
      title: "Human Lower Exoskeleton Robot",
      type: "Individual Graduation Thesis Project",
      period: "July 2022 – July 2023",
      organization: "Hebei University of Technology · Supervisor: Dr. Li Junqiang",
      domain: "Robotics",
      accent: "emerald",
      description: "Designed and analyzed a lower-limb assistive exoskeleton robot integrating mechanical structure modeling, kinematics, actuator/sensor selection, and embedded control considerations for human mobility augmentation.",
      technologies: ["SolidWorks", "MATLAB / Simulink", "ANSYS", "Robotics", "Sensors & Actuators", "Embedded Systems", "Control Systems"],
      achievement: "Completed as individual B.Eng. Mechatronics Engineering graduation thesis.",
      links: [
        { label: "Download CV", url: "assets/Md_Musa_Haque_CV.pdf" }
      ]
    },
    {
      title: "Explainable Liver Cirrhosis Mortality Prediction",
      type: "Published Research Implementation",
      period: "2026",
      organization: "Frontiers in Computer Science & AI",
      domain: "AI in Healthcare",
      accent: "cyan",
      description: "Explainable machine learning framework integrating SHapley Additive exPlanations (SHAP) in probability space to deliver global and patient-level interpretability for liver cirrhosis mortality risk stratification.",
      technologies: ["Python", "Scikit-Learn", "SHAP", "Predictive Modeling", "Clinical Analytics", "Risk Stratification"],
      achievement: "Identifies clinically meaningful factors (age, ascites, edema, hepatomegaly, spider angiomas, treatment type).",
      links: [
        { label: "DOI / Paper", url: "https://doi.org/10.32996/fcsai.2025.4.3.4x" }
      ]
    },
    {
      title: "AI-Based Brain MRI Glioma Segmentation",
      type: "Published Research Study",
      period: "2023",
      organization: "British Journal of Nursing Studies",
      domain: "Neural Networks",
      accent: "violet",
      description: "Deep learning segmentation workflow applying U-Net and DeepLab architectures to patient-specific FLAIR brain MRI scans for automated low-grade glioma boundary delineation and early diagnosis support.",
      technologies: ["Deep Learning", "U-Net", "DeepLab", "TensorFlow", "Medical Imaging", "FLAIR MRI", "CNN"],
      achievement: "10 Google Scholar citations · Supports automated neuro-oncology screening.",
      links: [
        { label: "Publisher Page", url: "https://al-kindipublisher.com/index.php/bjns/article/view/8675" }
      ]
    },
    {
      title: "Hospital Readmission Risk Prediction Pipeline",
      type: "Lead-Author Research Study",
      period: "2023",
      organization: "Journal of Medical and Health Studies",
      domain: "AI in Healthcare",
      accent: "magenta",
      description: "End-to-end exploratory data analysis, preprocessing, and predictive modeling workflow forecasting U.S. hospital readmissions to support targeted post-discharge interventions and healthcare cost reduction.",
      technologies: ["Python", "Pandas", "Seaborn", "Scikit-Learn", "EDA", "Healthcare Analytics"],
      achievement: "First-author paper · 13 Google Scholar citations.",
      links: [
        { label: "Publisher Page", url: "https://al-kindipublisher.com/index.php/jmhs/article/view/8551" }
      ]
    },
    {
      title: "Aerospace Engine Reliability Evaluation",
      type: "IEEE Best Paper Award Research",
      period: "2022",
      organization: "IEEE IATMSI-2022",
      domain: "Data Science",
      accent: "amber",
      description: "Statistical reliability modeling framework exploiting performance degradation distributions to evaluate failure behavior and operational reliability of aerospace engines.",
      technologies: ["Reliability Engineering", "Statistical Modeling", "Degradation Analysis", "MATLAB", "Aerospace Systems"],
      achievement: "Winner of IEEE Best Paper Award at IATMSI-2022.",
      links: [
        { label: "Google Scholar", url: "https://scholar.google.com/citations?user=ogv4OrIAAAAJ&hl=en" }
      ]
    },
    {
      title: "IoT Privacy & Threat Modeling Taxonomy",
      type: "Published Research Study",
      period: "2024",
      organization: "European Journal of Electrical Engineering & CS",
      domain: "Knowledge Engineering",
      accent: "indigo",
      description: "Structured security and privacy threat-modeling study analyzing heterogeneous IoT device categories—from wearables and healthcare sensors to connected industrial systems—highlighting regulatory compliance and risk mitigation.",
      technologies: ["IoT Security", "Threat Modeling", "GDPR", "Access Control", "Encryption", "Risk Analysis"],
      achievement: "Published in EJECE (Vol. 8, Issue 1) · 3 citations.",
      links: [
        { label: "Publisher Page", url: "https://eu-opensci.org/index.php/ejece/article/view/19597" }
      ]
    }
  ],

  /**
   * WORK EXPERIENCE (from latest CV)
   */
  experience: [
    {
      role: "Data Analyst",
      organization: "Taskimpetus Inc.",
      period: "July 2025 – July 2026",
      location: "United States",
      type: "Analytics & AI",
      accent: "cyan",
      responsibilities: [
        "Analyze health-related datasets using Artificial Intelligence and Machine Learning techniques.",
        "Develop predictive analytics models and interactive data visualization dashboards.",
        "Perform data cleaning, preprocessing, and rigorous statistical analysis.",
        "Collaborate with cross-functional teams to integrate data-driven analytics into decision-making.",
        "Ensure strict compliance with data privacy regulations (GDPR, HIPAA).",
        "Deliver actionable insights and strategic recommendations to optimize business outcomes."
      ],
      tags: ["Healthcare AI", "Predictive Analytics", "HIPAA", "GDPR", "Dashboards", "Python"]
    },
    {
      role: "Mechanical Engineer",
      organization: "Oushangyuan Process and Equipment Intelligent Co.",
      period: "July 2022 – July 2023",
      location: "China",
      type: "Engineering & Automation",
      accent: "emerald",
      responsibilities: [
        "Conducted 2D/3D mechanical design reviews for large-scale EPC engineering projects.",
        "Collaborated with R&D, manufacturing teams, and international clients on technical specifications.",
        "Supported equipment selection, process design, and turnkey engineering solutions.",
        "Worked with ion exchange and continuous chromatography industrial systems.",
        "Gained hands-on experience with evaporators and automated control platforms.",
        "Supported industrial engineering projects across fermentation and corn processing."
      ],
      tags: ["2D/3D CAD", "EPC Projects", "Automated Control", "Process Design", "R&D"]
    }
  ],

  /**
   * EDUCATION (from latest CV)
   */
  education: [
    {
      degree: "PhD, Computer Science & Engineering",
      institution: "Wright State University",
      location: "Dayton, Ohio, USA",
      period: "In Progress",
      metric: "Doctoral Candidate / Student",
      accent: "cyan"
    },
    {
      degree: "Master in Management Information System",
      institution: "International American University",
      location: "Los Angeles, California, USA",
      period: "March 2025",
      metric: "CGPA: 3.13 / 4.00",
      accent: "violet"
    },
    {
      degree: "B.Eng. in Mechatronics Engineering",
      institution: "Hebei University of Technology",
      location: "Hongqiao, Tianjin, China",
      period: "July 2023",
      metric: "CGPA: 3.61 / 4.00",
      accent: "emerald"
    }
  ],

  /**
   * PUBLICATIONS (All 14 verified Google Scholar publications)
   * Every publication title links directly to its original publisher or DOI website
   * (IEEE IATMSI-2022 falls back to Google Scholar because no public IEEE Xplore DOI was indexed).
   */
  publications: [
    {
      id: "pub-2026-cirrhosis",
      title: "An Explainable Machine Learning Framework for Mortality Risk Prediction of Liver Cirrhosis Patients in the U.S. Healthcare System",
      authors: "Ekramul Hasan, Nurtaz Begum Asha, Mustafizur Rahaman, Mostafizur Rahman Shakil, Md Musa Haque, Dipta Paul, Md Al Amin",
      year: 2026,
      venue: "Frontiers in Computer Science and Artificial Intelligence, 5(4), 15–26",
      doi: "10.32996/fcsai.2025.4.3.4x",
      url: "https://doi.org/10.32996/fcsai.2025.4.3.4x",
      publisher: "Al-Kindi Publisher / DOI",
      citations: 3,
      domain: "AI in Healthcare",
      type: "Journal Article"
    },
    {
      id: "pub-2026-hres",
      title: "A Review of Machine Learning Approaches for Optimizing Hybrid Renewable Energy Systems (HRES) in Decentralized Smart Grids: Enhancing Energy Efficiency and Grid Stability",
      authors: "Asif Ahamed, Hasib Fardin, Ekramul Hasan, S M Tamim Hossain Rimon, Md Musa Haque",
      year: 2026,
      venue: "Iranian Journal of Science and Technology, Transactions of Electrical Engineering, 50(1), 455–468",
      doi: "10.1007/s40998-025-00807-4",
      url: "https://doi.org/10.1007/s40998-025-00807-4",
      publisher: "Springer / DOI",
      citations: 2,
      domain: "Machine Learning",
      type: "Journal Review"
    },
    {
      id: "pub-2025-esophageal",
      title: "Enhancing Patient Outcomes with AI: Early Detection of Esophageal Cancer in the USA",
      authors: "Md Al Amin, Irin Akter Liza, Shah Foysal Hossain, Ekramul Hasan, Md Azharul Islam, Sarmin Akter, Shahriar Ahmed, Md Musa Haque",
      year: 2025,
      venue: "Journal of Medical and Health Studies, 6(1), 08–27",
      doi: "10.32996/jmhs.2024.6.1.2",
      url: "https://al-kindipublisher.com/index.php/jmhs/article/view/8583",
      publisher: "Al-Kindi Publisher",
      citations: 10,
      domain: "AI in Healthcare",
      type: "Journal Article"
    },
    {
      id: "pub-2024-anxiety",
      title: "Predicting and Monitoring Anxiety and Depression: Advanced Machine Learning Techniques for Mental Health Analysis",
      authors: "Md Al Amin, Irin Akter Liza, Shah Foysal Hossain, Ekramul Hasan, Md Musa Haque, Joy Chakra Bortty",
      year: 2024,
      venue: "British Journal of Nursing Studies, 4(2), 66–75",
      doi: "10.32996/bjns.2024.4.2.8",
      url: "https://al-kindipublisher.com/index.php/bjns/article/view/8143",
      publisher: "Al-Kindi Publisher",
      citations: 15,
      domain: "AI in Healthcare",
      type: "Journal Article"
    },
    {
      id: "pub-2024-diabetes",
      title: "Predictive Modeling for Diabetes Management in the USA: A Data-Driven Approach",
      authors: "Shahriar Ahmed, Md Musa Haque, Shah Foysal Hossain, Sarmin Akter, Md Al Amin, Irin Akter Liza, Ekramul Hasan",
      year: 2024,
      venue: "Journal of Medical and Health Studies, 5(4), 214–228",
      doi: "10.32996/jmhs.2024.5.4.24",
      url: "https://al-kindipublisher.com/index.php/jmhs/article/view/8521",
      publisher: "Al-Kindi Publisher",
      citations: 10,
      domain: "Machine Learning",
      type: "Journal Article"
    },
    {
      id: "pub-2024-iot",
      title: "IoT Complexity: Security, Vulnerabilities and Risks",
      authors: "Mizanur Rashid, Md Musa Haque, Wei Wang",
      year: 2024,
      venue: "European Journal of Electrical Engineering and Computer Science, 8(1), 1–9",
      doi: "10.24018/ejece.2024.8.1.597",
      url: "https://eu-opensci.org/index.php/ejece/article/view/19597",
      publisher: "European Open Science",
      citations: 3,
      domain: "Knowledge Engineering",
      type: "Journal Article"
    },
    {
      id: "pub-2024-cancer-genomics",
      title: "Cancer Drug Sensitivity Through Genomic Data: Integrating Insights for Personalized Medicine in the USA Healthcare System",
      authors: "Ekramul Hasan, Md Musa Haque, Shah Foysal Hossain, Md Al Amin, Shahriar Ahmed, Md Azharul Islam, Irin Akter Liza, Sarmin Akter",
      year: 2024,
      venue: "The American Journal of Medical Sciences and Pharmaceutical Research, 6(12), 36–53",
      doi: "10.37547/tajmspr/volume06issue12-06",
      url: "https://doi.org/10.37547/tajmspr/volume06issue12-06",
      publisher: "The American Journals / DOI",
      citations: 3,
      domain: "AI in Healthcare",
      type: "Journal Article"
    },
    {
      id: "pub-2023-readmissions",
      title: "Advancing Healthcare Outcomes with AI: Predicting Hospital Readmissions in the USA",
      authors: "Md Musa Haque, Shah Foysal Hossain, Sarmin Akter, Md Azharul Islam, Shahriar Ahmed, Irin Akter Liza, Md Al Amin",
      year: 2023,
      venue: "Journal of Medical and Health Studies, 4(5), 94–109",
      doi: "10.32996/jmhs.2023.4.5.13",
      url: "https://al-kindipublisher.com/index.php/jmhs/article/view/8551",
      publisher: "Al-Kindi Publisher",
      citations: 13,
      domain: "AI in Healthcare",
      type: "Journal Article"
    },
    {
      id: "pub-2023-mri",
      title: "AI-Based Brain MRI Segmentation for Early Diagnosis and Treatment Planning of Low-Grade Gliomas in the USA",
      authors: "Shah Foysal Hossain, Md Al Amin, Irin Akter Liza, Shahriar Ahmed, Md Musa Haque, Md Azharul Islam, Sarmin Akter",
      year: 2023,
      venue: "British Journal of Nursing Studies, 3(2), 37–55",
      doi: "10.32996/bjns.2023.3.2.5",
      url: "https://al-kindipublisher.com/index.php/bjns/article/view/8675",
      publisher: "Al-Kindi Publisher",
      citations: 10,
      domain: "Neural Networks",
      type: "Journal Article"
    },
    {
      id: "pub-2023-robotics-pandemic",
      title: "Retroactive about Robotics Application with Artificial Intelligence toward the Global Pandemic Scenario",
      authors: "Md Musa Haque, Chandan Sheikder, Rodrigue Djembong, Md Tawsif Wahid Piash",
      year: 2023,
      venue: "European Journal of Electrical Engineering and Computer Science, 7(2), 34–43",
      doi: "10.24018/ejece.2023.7.2.494",
      url: "https://doi.org/10.24018/ejece.2023.7.2.494",
      publisher: "European Open Science / DOI",
      citations: 3,
      domain: "Robotics",
      type: "Journal Article"
    },
    {
      id: "pub-2023-space-ai",
      title: "Artificial Intelligence's Significance in Space Research",
      authors: "Md Musa Haque, Chandan Sheikder, Aman Ullah Bin Siddique",
      year: 2023,
      venue: "Research & Reviews: Journal of Space Science & Technology, 12(1), 1–8",
      doi: "10.37591/rrjosst.v12i1.3704",
      url: "https://doi.org/10.37591/rrjosst.v12i1.3704",
      publisher: "STM Journals / DOI",
      citations: 0,
      domain: "Artificial Intelligence",
      type: "Journal Article"
    },
    {
      id: "pub-2022-clean-energy",
      title: "Public Service Institutions Leading the Way with Innovative Clean Energy Solutions",
      authors: "Asif Ahamed, Hasib Fardin, Ekramul Hasan, S M Tamim Hossain Rimon, Md Musa Haque, Abdullah Al Sakib",
      year: 2022,
      venue: "Journal of Population Therapeutics and Clinical Pharmacology, 29(04), 4477–4495",
      doi: "10.53555/sfgbhk87",
      url: "https://www.jptcp.com/index.php/jptcp/article/view/8473",
      publisher: "JPTCP / Mikky Publications",
      citations: 8,
      domain: "Data Science",
      type: "Journal Article"
    },
    {
      id: "pub-2022-aerospace-reliability",
      title: "Exploiting the Phenomena of Performance Degradation Distribution for Reliability Evaluation of Aerospace Engines",
      authors: "Md Musa Haque, Chandan Sheikder, Q. Hu",
      year: 2022,
      venue: "2022 IEEE International Conference on Interdisciplinary Approaches in Technology and Management for Social Innovation (IATMSI-2022)",
      doi: "",
      url: "https://scholar.google.com/citations?user=ogv4OrIAAAAJ&hl=en",
      publisher: "IEEE Conference · Best Paper Award",
      citations: 1,
      domain: "Data Science",
      type: "Conference Paper",
      award: "IEEE Best Paper Award"
    },
    {
      id: "pub-2022-wearable-sensors",
      title: "Towards the Wearable Cardiorespiratory Sensors for Aerospace Applications",
      authors: "Chandan Sheikder, Md Musa Haque",
      year: 2022,
      venue: "Journal of Aerospace Engineering & Technology, 12(3), 1–15",
      doi: "",
      url: "https://stmjournals.celnet.in/joaet/2023/towards-the-wearable-cardiorespiratory-sensors-for-aerospace-applications/",
      publisher: "STM Journals",
      citations: 1,
      domain: "Robotics",
      type: "Journal Article"
    }
  ],

  /**
   * FUTURE RESEARCH IDEAS (Clearly labeled as Proposed Future Research)
   * Grounded in Md Musa Haque's CV, published papers, and 7 target research domains.
   */
  researchIdeas: [
    {
      id: "idea-1",
      domain: "AI in Healthcare",
      status: "Proposed Future Research",
      accent: "magenta",
      title: "Causal-Explainable Multimodal Fusion for Longitudinal Chronic Disease Triage",
      problem: "Current clinical risk predictors often rely on single-modality snapshots and correlation-driven SHAP attributions that degrade under hospital distribution shifts.",
      overview: "Building on prior work in hospital readmissions, diabetes management, and liver cirrhosis mortality, this research proposes coupling EHR trajectories with physiological sensor streams and causal discovery graphs.",
      methodology: "Construct a temporal multimodal transformer constrained by directed acyclic clinical causal graphs; evaluate calibration, counterfactual fairness, and probability-space SHAP stability across multi-site cohorts.",
      impact: "Improves bedside clinician trust, reduces false-negative triage errors, and establishes auditable HIPAA/GDPR-ready clinical decision pipelines.",
      timeline: [
        "Phase 1: Causal graph elicitation & cohort harmonization",
        "Phase 2: Temporal multimodal architecture design",
        "Phase 3: Cross-site robustness & calibration auditing",
        "Phase 4: Clinical interpretability & user-study evaluation"
      ]
    },
    {
      id: "idea-2",
      domain: "Robotics",
      status: "Proposed Future Research",
      accent: "emerald",
      title: "Intent-Adaptive Neuro-Control for Lightweight Lower-Limb Exoskeletons",
      problem: "Static PID or rule-based gait controllers struggle to adapt smoothly when wearers transition across stairs, uneven terrain, or variable walking speeds.",
      overview: "Extends the B.Eng. Human Lower Exoskeleton Robot thesis into an AI-driven shared-autonomy control loop fusing inertial, force, and wearable cardiorespiratory cues.",
      methodology: "Combine physics-informed musculoskeletal simulation (MATLAB/Simulink & ANSYS) with lightweight reinforcement learning and online safety-barrier filtering for embedded deployment.",
      impact: "Lowers metabolic cost during rehabilitation and industrial load-bearing while preserving deterministic real-time safety guarantees.",
      timeline: [
        "Phase 1: Digital-twin kinematics & sensor-suite fusion",
        "Phase 2: Physics-informed gait intent estimation",
        "Phase 3: Control barrier function safety verification",
        "Phase 4: Hardware-in-the-loop latency benchmarking"
      ]
    },
    {
      id: "idea-3",
      domain: "Neural Networks",
      status: "Proposed Future Research",
      accent: "violet",
      title: "Uncertainty-Aware Foundation-Model Adaptation for Low-Grade Glioma MRI",
      problem: "Standard U-Net and DeepLab segmenters can produce overconfident tumor boundaries on out-of-distribution scanners or motion-corrupted FLAIR scans.",
      overview: "Advances prior brain MRI segmentation work by introducing parameter-efficient adaptation and calibrated voxel-wise uncertainty maps for radiologist-in-the-loop review.",
      methodology: "Fine-tune lightweight vision-backbone adapters with hybrid Dice-boundary loss, conformal prediction sets, and active querying of high-entropy slices.",
      impact: "Flags ambiguous tumor margins automatically for expert review, accelerating safer early diagnosis and surgical planning.",
      timeline: [
        "Phase 1: Multi-scanner FLAIR preprocessing pipeline",
        "Phase 2: Adapter-based segmentation + boundary loss",
        "Phase 3: Conformal uncertainty calibration",
        "Phase 4: Radiologist-in-the-loop ablation study"
      ]
    },
    {
      id: "idea-4",
      domain: "Knowledge Engineering",
      status: "Proposed Future Research",
      accent: "cyan",
      title: "Ontology-Grounded Clinical Knowledge Graphs for Hallucination-Resistant AI",
      problem: "Unconstrained neural models and LLMs in healthcare risk generating clinically plausible yet factually unsupported recommendations.",
      overview: "Integrates structured medical ontologies (SNOMED CT, ICD, drug-gene interaction graphs) with predictive ML risk engines to enforce verifiable reasoning traces.",
      methodology: "Build a dynamic biomedical knowledge graph with provenance edges, neuro-symbolic query validation, and automated contradiction checking against clinical guidelines.",
      impact: "Creates transparent, citation-backed clinical decision support aligned with regulatory auditing and explainable AI standards.",
      timeline: [
        "Phase 1: Schema alignment & provenance modeling",
        "Phase 2: Graph-embedding + ML risk integration",
        "Phase 3: Neuro-symbolic constraint verification",
        "Phase 4: Factuality & auditability benchmark"
      ]
    },
    {
      id: "idea-5",
      domain: "Machine Learning",
      status: "Proposed Future Research",
      accent: "indigo",
      title: "Privacy-Preserving Federated Learning for IoMT & Smart Hospital Networks",
      problem: "Cross-institutional healthcare ML models suffer from data silos, while centralizing wearable and IoT streams exposes sensitive patient telemetry to cyber-risks.",
      overview: "Connects prior IoT vulnerability threat modeling with HIPAA/GDPR-compliant federated learning across edge medical devices and hospital nodes.",
      methodology: "Evaluate differentially private gradient aggregation, Byzantine-robust updates, and lightweight anomaly detection against simulated inference and poisoning attacks.",
      impact: "Enables collaborative clinical model training across hospitals without transferring raw patient records.",
      timeline: [
        "Phase 1: IoMT threat model & attack surface mapping",
        "Phase 2: Differentially private federated protocol",
        "Phase 3: Robustness against poisoned edge nodes",
        "Phase 4: Utility-privacy Pareto evaluation"
      ]
    },
    {
      id: "idea-6",
      domain: "Data Science",
      status: "Proposed Future Research",
      accent: "amber",
      title: "Digital-Twin Reliability Forecasting for Safety-Critical Aerospace & Energy Assets",
      problem: "Unscheduled downtime in turbines, aerospace engines, and hybrid renewable microgrids incurs steep safety and economic penalties.",
      overview: "Synthesizes IEEE Best Paper work on degradation-distribution reliability with recent ML-based HRES optimization reviews into a streaming predictive-maintenance architecture.",
      methodology: "Deploy real-time ingestion (Kafka/Spark/Airflow) feeding physics-constrained survival models and probabilistic remaining-useful-life (RUL) estimators.",
      impact: "Extends asset lifespan and grid stability while cutting unnecessary preventive maintenance costs.",
      timeline: [
        "Phase 1: Streaming telemetry ingestion architecture",
        "Phase 2: Degradation-distribution survival modeling",
        "Phase 3: Probabilistic RUL & anomaly alerting",
        "Phase 4: Grid/engine simulation stress-testing"
      ]
    },
    {
      id: "idea-7",
      domain: "Artificial Intelligence",
      status: "Proposed Future Research",
      accent: "sky",
      title: "Autonomous Multi-Agent Decision Support for Resilient Space & Pandemic Robotics",
      problem: "High-latency space missions and high-contagion hospital environments demand coordinated autonomous systems capable of acting reliably under partial observability.",
      overview: "Unifies earlier space-AI and pandemic-robotics studies into a decentralized multi-agent planning framework combining perception, SLAM localization, and human-in-the-loop overrides.",
      methodology: "Develop hierarchical task allocation with Kalman-filtered localization, uncertainty-gated communication, and formal safety fallback policies.",
      impact: "Improves operational continuity when human intervention is delayed, hazardous, or bandwidth-constrained.",
      timeline: [
        "Phase 1: Multi-agent coordination & latency modeling",
        "Phase 2: Sensor-fusion localization refinement",
        "Phase 3: Safe human-override protocol design",
        "Phase 4: Simulated pandemic & orbital mission tests"
      ]
    }
  ],

  /**
   * ACADEMIC ACHIEVEMENTS (from latest CV)
   */
  achievements: {
    awards: [
      {
        title: "IEEE Best Paper Award",
        event: "IEEE International Conference on Interdisciplinary Approaches in Technology and Management for Social Innovation (IATMSI-2022)",
        paperTitle: "Exploiting the Phenomena of Performance Degradation Distribution for Reliability Evaluation of Aerospace Engines",
        year: "2022",
        url: "https://scholar.google.com/citations?user=ogv4OrIAAAAJ&hl=en"
      }
    ],
    editorialBoards: [
      {
        journal: "Journal of Healthcare Quality and Safety",
        role: "Editorial Board Member"
      },
      {
        journal: "Journal of Medical and Health Studies",
        role: "Editorial Board Member"
      }
    ],
    peerReviews: [
      { journal: "Journal of Healthcare Quality and Safety", count: 6 },
      { journal: "IAES International Journal of Robotics and Automation", count: 4 },
      { journal: "Journal of Medical and Health Studies", count: 3 },
      { journal: "International Journal of Electrical and Computer Engineering", count: 2 },
      { journal: "British Journal of Nursing Studies", count: 2 },
      { journal: "Institute of Advance Engineering and Science", count: 2 },
      { journal: "Engineering, Technology and Applied Science Research (ETASR)", count: 2 },
      { journal: "Journal of Engineering Research and Sciences (GENRS)", count: 1 },
      { journal: "Frontiers in Computer Science and Artificial Intelligence", count: 1 },
      { journal: "Journal of Global Research and Innovation", count: 1 },
      { journal: "Indonesian Journal of Electrical Engineering and Informatics", count: 1 }
    ],
    peerReviewNote: "Sum of 11 unique journal entries listed on Md_Musa_Haque_CV.pdf (25 certificates). Note: \"International Journal of Electrical and Computer Engineering (2)\" appears twice on page 2 of the uploaded CV; update js/data.js if those represent 2 separate sets (total 27)."
  }
};
