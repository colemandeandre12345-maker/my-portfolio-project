// All portfolio content lives here — edit this file to update the site.
// Sections with empty lists are hidden automatically.

export const profile = {
  name: 'Kevin Barber',
  initials: 'KB',
  title: 'Software Engineer',
  headline: 'I build business software that takes the busy work off people’s plates, from approval workflows to AI that reads the contract for you.',
  summary:
    '7+ years building full-stack platforms with Python, PHP and MySQL. I design the data model, build the APIs and ship the dashboards, ' +
    'and I add AI where it saves real time: summarizing documents, explaining errors and answering questions about code.',
  location: 'Washington DC-Baltimore Area',
  phone: '(872) 246-5693',
  phoneHref: 'tel:+18722465693',
  email: 'colemandeandre12345@gmail.com',
  resume: '/kevin-barber-resume.pdf',
}

export const heroStats = [
  { value: '7+', label: 'Years building software' },
  { value: '4', label: 'Companies' },
  { value: '10', label: 'Platforms in this portfolio' },
  { value: '3', label: 'Edchart certifications' },
]

// Scrolling strip under the hero.
export const marquee = [
  'Python', 'PHP', 'MySQL', 'JavaScript', 'REST APIs', 'WordPress', 'AI integration', 'Dashboards',
  'Workflow automation', 'Document processing', 'Maps', 'Reporting',
]

// Work history, most recent first. end: null means current role.
export const experience: {
  company: string
  role: string
  start: string
  end: string | null
  location?: string
  summary: string
  points: string[]
  tech: string[]
}[] = [
  {
    company: 'AutoBridge Systems',
    role: 'Senior Software Engineer',
    start: '2025-11',
    end: null,
    location: 'Washington DC-Baltimore Area',
    summary: 'Lead the design and build of AI-assisted platforms for system monitoring, document intelligence and developer knowledge.',
    points: [
      'Design backend services and APIs that check service availability and response times, open incidents and alert the team',
      'Build AI features that extract key terms from contracts, summarize documents and answer questions with references to the source',
      'Set system architecture, review code and guide other developers on design decisions',
    ],
    tech: ['Python', 'REST APIs', 'SQL', 'AI / LLM APIs', 'GitHub API'],
  },
  {
    company: 'Freedom Software',
    role: 'Software Developer II',
    start: '2023-12',
    end: '2025-11',
    summary: 'Built multi-user business platforms for hiring, field service, financial analysis and asset management.',
    points: [
      'Developed role-based platforms with scheduling, file uploads and PDF resume parsing',
      'Built Excel and CSV import pipelines feeding financial dashboards, period comparisons and AI summaries',
      'Added map views and mobile-friendly screens so field teams can update jobs and upload photos on site',
    ],
    tech: ['Python', 'JavaScript', 'MySQL', 'Maps', 'AI summaries'],
  },
  {
    company: 'KDB Development',
    role: 'Software Developer',
    start: '2021-05',
    end: '2023-06',
    summary: 'Built the systems companies run on every day: approvals, customer relationships and inventory.',
    points: [
      'Built approval workflows that route requests to the right person, with email notifications and a full audit history',
      'Designed relational schemas for customers, sales pipelines, products, warehouses and purchase orders',
      'Delivered reporting dashboards, low-stock alerts and role-based access control',
    ],
    tech: ['PHP', 'MySQL', 'Python', 'JavaScript', 'REST APIs'],
  },
  {
    company: 'Taoti Creative',
    role: 'Software Developer',
    start: '2019-03',
    end: '2022-07',
    location: 'United States',
    summary: 'Built and maintained websites and web applications for agency clients.',
    points: [
      'Built custom WordPress themes and plugins to match each client’s design and content needs',
      'Developed PHP and MySQL features, forms and third-party integrations',
      'Handled ongoing content updates and support after launch',
    ],
    tech: ['WordPress', 'PHP', 'MySQL', 'JavaScript', 'HTML / CSS'],
  },
]

export const certifications = [
  'Edchart Certified Advanced PHP & MySQL Developer Subject Matter Expert',
  'Edchart WordPress Developer Subject Matter Expert',
  'Edchart Certified Python Full Stack Developer Subject Matter Expert',
]

// Roles this work maps to, drawn from the projects below.
export const roles: { title: string; emoji: string; fit: string; projects: string[] }[] = [
  {
    title: 'Full-Stack Engineer',
    emoji: '🧩',
    fit: 'Complete multi-user applications, from database and APIs to the screens people use every day.',
    projects: ['ContractIQ', 'TalentTrack', 'ClientBridge'],
  },
  {
    title: 'Backend & API Engineer',
    emoji: '⚙️',
    fit: 'Services, scheduled jobs and integrations that keep systems running and data flowing.',
    projects: ['SentinelOps AI', 'StockPilot', 'FieldService Pro'],
  },
  {
    title: 'AI Integration Engineer',
    emoji: '✨',
    fit: 'AI features that save real time: document extraction, summaries, log analysis and code search.',
    projects: ['ContractIQ', 'DevKnowledge AI', 'SentinelOps AI'],
  },
  {
    title: 'Business Systems Developer',
    emoji: '📋',
    fit: 'Approvals, CRM, inventory and hiring tools that replace spreadsheets and email chains.',
    projects: ['WorkFlowPro', 'ClientBridge', 'StockPilot'],
  },
  {
    title: 'Data & Dashboard Developer',
    emoji: '📊',
    fit: 'Imports, reports and dashboards that turn raw data into clear answers.',
    projects: ['FinSight Enterprise', 'SentinelOps AI', 'GeoAsset Intelligence'],
  },
  {
    title: 'PHP & WordPress Developer',
    emoji: '🌐',
    fit: 'Custom themes, plugins and PHP/MySQL features for websites that need to do more.',
    projects: ['Agency client sites'],
  },
]

export type Category = 'AI' | 'Business' | 'Data'

// Featured projects. visual picks the mock screen drawn in ProjectVisual.tsx.
export const projects: {
  name: string
  visual: string
  color: string
  categories: Category[]
  challenge: string
  approach: string
  tagline: string
  description: string
  highlights: string[]
  stack: string[]
}[] = [
  {
    name: 'SentinelOps AI',
    visual: 'monitor',
    color: '#ff4d8d',
    categories: ['AI', 'Data'],
    tagline: 'Smart system monitoring platform',
    description:
      'A platform that helps companies monitor their software systems, websites and APIs. It checks whether systems are working correctly and alerts developers when something goes wrong.',
    challenge:
      'When a website or API becomes slow or stops working, teams need to know right away, and then work out why it happened.',
    approach:
      'Each service is checked automatically for availability and response time. A slow or failing service opens an incident and alerts the team, and AI analyzes the system logs to suggest possible causes.',
    highlights: [
      'Monitors websites and API endpoints for availability and response times',
      'Detects unusual performance changes',
      'Creates and manages technical incidents, with email notifications when problems occur',
      'Dashboards for system performance',
      'Analyzes error logs and suggests possible solutions',
      'Keeps a history of system problems and how they were resolved',
    ],
    stack: ['Backend', 'APIs', 'Databases', 'Monitoring', 'Automation', 'AI'],
  },
  {
    name: 'ContractIQ',
    visual: 'document',
    color: '#6c4cff',
    categories: ['AI', 'Business'],
    tagline: 'AI document management platform',
    description:
      'A document management system that helps companies organize, review and understand business documents such as contracts, agreements and reports.',
    challenge:
      'Reading every contract by hand to find dates, payment terms, responsibilities and deadlines is slow and easy to get wrong.',
    approach:
      'Users upload PDF or Word documents. The platform extracts the key information, answers questions about the documents, compares versions and sends notifications when important dates are approaching.',
    highlights: [
      'Upload and organize PDF and Word documents',
      'Automatic extraction of contract dates, payment terms, responsibilities and deadlines',
      'Keyword search, plus natural-language questions about uploaded documents',
      'Short document summaries and contract version comparison',
      'Deadline and expiration tracking with notifications',
      'Document access and user permission management',
    ],
    stack: ['Full-stack', 'Python', 'Databases', 'File processing', 'Authentication', 'AI'],
  },
  {
    name: 'FinSight Enterprise',
    visual: 'finance',
    color: '#00b894',
    categories: ['AI', 'Data'],
    tagline: 'Business financial analysis platform',
    description:
      'A financial management platform that helps small and medium-sized businesses understand their income, expenses, cash flow and financial performance.',
    challenge:
      'Financial data scattered across spreadsheets is hard to turn into a clear picture of performance, changes and risks.',
    approach:
      'Companies import Excel or CSV files. The system categorizes the data, calculates key figures and shows them on a dashboard, and AI writes simple summaries that explain important changes, unusual expenses and possible risks.',
    highlights: [
      'Imports financial data from Excel and CSV files',
      'Organizes income and expenses, with monthly and yearly performance tracking',
      'Cash-flow reports, charts and period-to-period comparisons',
      'Detects unusual expenses or changes',
      'AI-powered financial summaries',
      'Multiple companies and user accounts, with report export for management',
    ],
    stack: ['Backend', 'Databases', 'Data processing', 'Reporting', 'Dashboards', 'AI'],
  },
  {
    name: 'DevKnowledge AI',
    visual: 'code',
    color: '#3a86ff',
    categories: ['AI'],
    tagline: 'AI software development assistant',
    description:
      'A platform that helps software teams understand and manage their codebases, so developers joining an existing project find what they need faster.',
    challenge:
      'New developers spend a lot of time reading code, learning the system structure and hunting for documentation.',
    approach:
      'A developer connects a GitHub repository. The system analyzes the code and documentation and answers natural-language questions, such as "How does user authentication work?", with references to the relevant files.',
    highlights: [
      'Connects GitHub repositories and analyzes source code and documentation',
      'Natural-language code search and architecture questions',
      'Identifies important files and dependencies',
      'Generates technical documentation and explains selected code sections',
      'Answers link back to the original source files',
      'Tracks changes when the repository is updated',
    ],
    stack: ['Software engineering', 'GitHub API', 'Code analysis', 'Databases', 'AI'],
  },
  {
    name: 'GeoAsset Intelligence',
    visual: 'map',
    color: '#ff9f1c',
    categories: ['AI', 'Data'],
    tagline: 'GIS infrastructure management platform',
    description:
      'A platform that helps companies manage infrastructure assets such as roads, bridges, buildings, pipelines and electrical equipment using interactive maps.',
    challenge:
      'Asset locations, inspection reports and maintenance records usually live in separate places, so it is hard to see which assets need attention first.',
    approach:
      'Geographic data and assets are combined on an interactive map. Selecting an asset shows its location, condition, inspection history and maintenance records, and AI summarizes inspection reports to help set maintenance priorities.',
    highlights: [
      'Interactive maps with asset layers, plus geographic data import',
      'Stores asset information, locations, inspection reports and maintenance history',
      'Search and filter assets by location or condition',
      'Generates maintenance reports',
      'AI summaries of inspection documents',
      'Identifies assets that may require maintenance',
    ],
    stack: ['Full-stack', 'Geospatial databases', 'Maps', 'Data visualization', 'APIs', 'AI'],
  },
  {
    name: 'WorkFlowPro',
    visual: 'workflow',
    color: '#8e44ec',
    categories: ['Business'],
    tagline: 'Business process automation platform',
    description:
      'A web application that helps companies manage everyday business processes, bringing emails, spreadsheets and manual approvals into one system.',
    challenge:
      'Expense approvals, purchase requests, leave and document reviews often run through scattered emails and spreadsheets, so requests stall and nobody knows their status.',
    approach:
      'Managers build workflows for each request type. A submitted request is sent automatically to the right approver, and employees track its status without chasing anyone by email.',
    highlights: [
      'Company accounts, with employees and assigned roles',
      'Custom approval processes for expenses, purchases, leave and document reviews',
      'Approve or reject requests, with automatic email notifications',
      'Tracking of pending and completed tasks',
      'Reports showing team activity',
      'Complete history of approvals',
    ],
    stack: ['Full-stack', 'Backend', 'Databases', 'User permissions', 'Workflow automation'],
  },
  {
    name: 'StockPilot',
    visual: 'inventory',
    color: '#00a8e8',
    categories: ['Business', 'Data'],
    tagline: 'Inventory and supply management system',
    description:
      'An inventory management platform that helps businesses track products, warehouse stock, suppliers and purchase orders across multiple storage locations.',
    challenge:
      'With many products spread across several warehouses, it is hard to keep stock counts accurate and to reorder before items run out.',
    approach:
      'Stock updates automatically when products are sold, received or transferred between warehouses. Managers see what is running low and create purchase orders for suppliers.',
    highlights: [
      'Add, edit and organize products, with stock quantities per warehouse',
      'Records of incoming and outgoing inventory and product movement history',
      'Purchase orders and supplier management',
      'Low-stock alerts',
      'Inventory reports',
      'Employee access control',
    ],
    stack: ['Database architecture', 'Business logic', 'APIs', 'Transactions', 'Reporting'],
  },
  {
    name: 'ClientBridge',
    visual: 'crm',
    color: '#ff6b35',
    categories: ['Business'],
    tagline: 'Customer relationship management platform',
    description:
      'A CRM that helps businesses organize customer information, manage sales opportunities and track communication with potential clients, all in one place.',
    challenge:
      'Sales teams that rely on separate spreadsheets and email records lose track of customers, conversations and follow-ups.',
    approach:
      'Employees record customers, company details and conversations, and move each sales opportunity through stages from new lead to completed sale. Managers review activity and team performance.',
    highlights: [
      'Customer profiles with contact and company information',
      'Sales opportunities tracked through pipeline stages',
      'Follow-up reminders and a record of customer communication',
      'Customers assigned to employees',
      'Sales performance dashboards and customer activity reports',
      'Search and filter across customer records',
    ],
    stack: ['Full-stack', 'Relational databases', 'User management', 'Reporting', 'APIs'],
  },
  {
    name: 'TalentTrack',
    visual: 'hiring',
    color: '#e84393',
    categories: ['AI', 'Business'],
    tagline: 'Employee recruitment and hiring platform',
    description:
      'A recruitment platform that helps companies organize job applications, review candidates, schedule interviews and manage the hiring process.',
    challenge:
      'Recruiters juggle resumes, interview schedules and feedback across many candidates and roles, which makes hiring slow and hard to coordinate.',
    approach:
      'Candidates move through hiring stages, from application to final decision. AI summarizes resumes and highlights relevant experience, while final hiring decisions stay with the company.',
    highlights: [
      'Create and publish job openings, and receive and organize applications',
      'Resume upload, with information extracted from PDF resumes',
      'Candidates tracked through hiring stages',
      'Interview scheduling and interview feedback',
      'Candidate qualifications compared with job requirements',
      'Recruitment reports, with recruiter and hiring-manager accounts',
    ],
    stack: ['Full-stack', 'File processing', 'Databases', 'Authentication', 'Scheduling', 'AI'],
  },
  {
    name: 'FieldService Pro',
    visual: 'field',
    color: '#20bf6b',
    categories: ['Business'],
    tagline: 'Field service management platform',
    description:
      'A platform that helps companies manage employees who work outside the office, such as maintenance technicians, installation teams and repair specialists.',
    challenge:
      'Office teams need to assign jobs, follow progress and collect service reports from technicians who are out on site.',
    approach:
      'Each service request becomes a job with a location, description and deadline, assigned to a technician. Technicians update status, upload photos and submit completion reports from a mobile-friendly interface.',
    highlights: [
      'Customer service requests, with customer and location information',
      'Jobs assigned to employees and shown on a map',
      'Tracking of job status and deadlines',
      'Photo and document uploads, plus service completion reports',
      'Records of materials and equipment used',
      'Employee schedules and service performance reports',
    ],
    stack: ['Full-stack', 'Databases', 'APIs', 'File uploads', 'Maps', 'Mobile-friendly design'],
  },
]

export const principles = [
  { emoji: '🎯', title: 'Solve the real problem', text: 'Start from the email chain or spreadsheet people are stuck in, and build the tool that replaces it.' },
  { emoji: '🧱', title: 'Data model first', text: 'A clean schema makes every report, permission and integration easier later on.' },
  { emoji: '🤖', title: 'AI where it earns its place', text: 'Use AI to summarize, extract and explain, and keep the final decision with people.' },
  { emoji: '🔔', title: 'Know before users do', text: 'Health checks, alerts and history so problems are found and fixed fast.' },
]

export const stack: Record<string, string[]> = {
  'Top skills': ['Software Design', 'Software Development', 'Software Systems Engineering'],
  Languages: ['Python', 'PHP', 'JavaScript', 'SQL', 'HTML / CSS'],
  'Backend & APIs': ['REST APIs', 'Authentication', 'User permissions', 'Scheduled jobs', 'Email notifications', 'Third-party integrations'],
  Data: ['MySQL', 'Relational database design', 'Excel / CSV import', 'Reporting', 'Dashboards'],
  AI: ['Document extraction', 'Summaries', 'Natural-language search', 'Log analysis'],
  Web: ['WordPress themes & plugins', 'Responsive, mobile-friendly UI', 'Maps'],
}
