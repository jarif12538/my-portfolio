import parcelFlowPreview from '../assets/projects/parcel-flow.png'
import opsDeskPreview from '../assets/projects/ops-desk.png'
import phishGuardPreview from '../assets/projects/phishgguard.png'
import wazuhPreview from '../assets/projects/wazuh siem.png'
import logAnalyzerPreview from '../assets/projects/log-analyzer.svg'
import campusNetworkPreview from '../assets/projects/campus.png'

const project = [



  {
    id: 1,
    image: parcelFlowPreview,
    imageAlt: "ParcelFlow courier and rider dispatch platform preview",
    title: "ParcelFlow – Courier & Rider Dispatch Platform",
    description: "A full-stack courier and rider dispatch platform designed to streamline parcel operations, automate rider assignments, manage delivery workflows, and provide structured delivery tracking.",
    fullDescription: [
      "Designed and developed a full-stack courier management platform with a Next.js frontend and a RESTful backend built using Node.js, Express.js, and TypeScript.",
      "Implemented role-based authentication and access control for customers, riders, and administrators using Better Auth.",
      "Developed courier dispatch workflows that allow administrators to assign available riders to parcel deliveries.",
      "Implemented parcel lifecycle management, rider assignment acceptance and rejection, delivery status updates, and OTP-based delivery verification.",
      "Designed a relational database architecture for managing users, rider profiles, addresses, parcels, assignments, delivery events, notifications, and audit logs.",
      "Integrated Zod for backend request validation and TiDB Cloud for database management."
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Better Auth",
      "MySQL",
      "TiDB Cloud",
      "Zod",
      "Tailwind CSS"
    ],
    link: "https://github.com/jarif12538/Parcel_frontend",
    liveLink: "https://parcel-frontend-gilt.vercel.app/"
  },

  {
    id: 2,
    image: opsDeskPreview,
    imageAlt: "Ops-Desk team operations management dashboard preview",
    title: "Ops-Desk – Team Operations Management System",
    description: "A full-stack team operations management platform designed to centralize organizational workflows, streamline task delegation, manage departments and teams, and improve collaboration through role-based dashboards.",
    fullDescription: [
      "Designed and developed a full-stack operations management platform with dedicated dashboards for administrators, team leaders, and members to manage organizational workflows.",
      "Engineered RESTful APIs for member, department, and group management, including team leader assignment, group membership synchronization, and role-based data access.",
      "Built a task management workflow supporting task delegation, priority levels, due dates, status tracking, and role-based permissions.",
      "Implemented department-targeted announcements with pinned notices to facilitate structured organizational communication.",
      "Developed a session heartbeat mechanism to track user presence and maintain visibility into team activity.",
      "Designed role-specific workflows to coordinate team responsibilities, monitor task progress, and simplify administrative operations."
    ],
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "OAuth",
      "MongoDB",
      "Tailwind CSS"
    ],
    link: "https://github.com/jarif12538/Ops-Desk",
    liveLink: "http://ops-desk-im2b.vercel.app"
  },
  {
    id: 3,
    image: phishGuardPreview,
    imageAlt: "PhishGuard AI-assisted phishing investigation dashboard preview",
    title: "PhishGuard – AI-Assisted Phishing Investigation Tool",
    description: "A Python-based phishing investigation platform designed to help security analysts analyze suspicious emails, identify malicious indicators, enrich threat intelligence, and generate structured investigation reports using rule-based detection and AI-assisted analysis.",
    fullDescription: [
      "Developed a phishing email analysis platform using Python and FastAPI to extract and investigate email headers, URLs, sender information, and authentication results.",
      "Implemented a rule-based threat assessment engine combined with AI-assisted analysis to identify suspicious email characteristics and generate explainable security findings.",
      "Integrated Indicator of Compromise (IOC) extraction and threat intelligence enrichment to provide additional context for suspicious URLs, domains, and other email artifacts.",
      "Implemented Retrieval-Augmented Generation (RAG) to retrieve relevant cybersecurity knowledge and support contextual phishing investigations.",
      "Designed a human-in-the-loop investigation workflow, allowing analysts to review findings, validate evidence, and make informed security decisions.",
      "Implemented audit logging to maintain investigation records and support traceability and security reporting."
    ],
    tech: [
      "React",
      "Python",
      "FastAPI",
      "Ollama",
      "ChromaDB",
      "MongoDB"
    ],
    link: "https://github.com/jarif12538/PhishGuard"
  },

  {
    id: 4,
    image: wazuhPreview,
    imageAlt: "Wazuh SIEM and security monitoring dashboard screenshot",
    title: "SIEM & Security Monitoring",
    description: "Protecting organization from cyberattacks using SIEM and security monitoring.",
    fullDescription: [
      "Centralized and analyzed Security logs form multiple endpoints using Wazuh SIEM for near real-time threat and event monitoring.",
      "Investigate authentication,system,and network security events to identify anomalous activity and potential security threats.",
      "Implemented File Integrity Monitoring,vulnerability detection,and automated active response to suspicious activity.",
      "Mapped detected security events to MITRE ATT&CK techniques and perform alert analysis to access potential attack behavior."
    ],
    tech: ["Wazuh", "SIEM", "Linux", "FIM"],
    link: ""
  },
  {
    id: 5,
    image: logAnalyzerPreview,
    imageAlt: "Temporary terminal illustration for the SOC log analyzer project",
    title: "SOC Log Analyzer",
    description: "A Python-based security log analysis tool built to parse logs and surface suspicious activity for SOC-style investigation.",
    fullDescription: [
      "Developed a Python-based security log analysis tool to parse and analyze system/security logs for suspicious activity.",
      "Implemented automated detection and identification of security-relevant events to support SOC-style monitoring and investigation.",
      "Designed the tool to organize analyzed log data and present meaningful security findings for easier incident investigation."
    ],
    tech: ["Python", "JavaScript", "Cybersecurity"],
    link: "https://github.com/jarif12538/soc-log-analizer.git"
  },

  {
    id: 6,
    image: campusNetworkPreview,
    imageAlt: "Campus network design and topology screenshot",
    title: "Campus Network Design & Implementation",
    description: "Designed and implemented a multi-campus enterprise network in Cisco Packet Tracer, with VLAN segmentation and secured access.",
    fullDescription: [
      "Designed and implemented a multi-campus enterprise network, connecting multiple faculties and departments.",
      "Configured VLANs, inter-VLAN routing, and switch port assignments to enforce logical network segmentation between departments.",
      "Implemented DHCP and port security to improve network management and security.",
      "Configured and tested switches, routers, access points, and end devices — validating connectivity and network functionality across the campus."
    ],
    tech: ["Cisco Packet Tracer", "Networking"],
    link: ""
  },

]

export default project