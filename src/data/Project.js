import wazuhPreview from '../assets/projects/wazuh-lab.svg'
import logAnalyzerPreview from '../assets/projects/log-analyzer.svg'
import campusNetworkPreview from '../assets/projects/campus-network.svg'
import expenseTrackerPreview from '../assets/projects/expense-tracker.svg'

const project = [
  {
    id: 1,
    image: wazuhPreview,
    imageAlt: "Temporary dashboard illustration for the Wazuh SIEM lab project",
    title: "Self-Hosted Wazuh SIEM Lab",
    description: "Deployed a self-hosted Wazuh SIEM to centralize log collection and monitor system/network activity in real time.",
    fullDescription: [
      "Deployed a Wazuh server and enrolled multiple agents to collect and centralize log data.",
      "Analyzed logs to identify anomalies and understand system/network activity in near real time.",
      "Configured file integrity monitoring, vulnerability detection, and active response rules to strengthen the lab's security posture."
    ],
    tech: ["Wazuh", "SIEM", "Linux"],
    link: ""
  },
  {
    id: 2,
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
    id: 3,
    image: campusNetworkPreview,
    imageAlt: "Temporary network topology illustration for the campus network project",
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
  {
    id: 4,
    image: expenseTrackerPreview,
    imageAlt: "Temporary finance dashboard illustration for the expense tracker project",
    title: "Personal Expense Tracker",
    description: "A personal finance tool to track and manage day-to-day expenses.",
    fullDescription: [
      "Built a personal expense tracker to record, categorize, and review daily spending.",
      "Add more detail here about what it's built with and what problem it solves for you."
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    link: ""
  }
]

export default project