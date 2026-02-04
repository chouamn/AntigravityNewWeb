import { Component } from '@angular/core';

interface Service {
  title: string;
  description: string;
  icon: string;
  capabilities: string[];
}

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  services: Service[] = [
    {
      title: 'Digital Transformation',
      description: 'Modernize legacy systems and processes with cloud-native architectures, DevOps practices, and agile methodologies to accelerate innovation.',
      icon: 'transform',
      capabilities: ['Enterprise Architecture', 'Cloud Migration', 'Agile Transformation', 'Digital Strategy']
    },
    {
      title: 'AI & Machine Learning',
      description: 'Leverage artificial intelligence and machine learning to unlock data-driven insights, automate decision-making, and create predictive models.',
      icon: 'ai',
      capabilities: ['Predictive Analytics', 'NLP & Computer Vision', 'ML Model Development', 'AI Strategy & Roadmap']
    },
    {
      title: 'Cloud Solutions',
      description: 'Design, deploy, and manage scalable cloud infrastructure across AWS, Azure, and GCP to optimize performance, security, and cost efficiency.',
      icon: 'cloud',
      capabilities: ['Multi-Cloud Architecture', 'Cloud Security', 'Infrastructure as Code', 'Cost Optimization']
    },
    {
      title: 'Data Analytics',
      description: 'Transform raw data into actionable business intelligence through advanced analytics, data warehousing, and real-time reporting solutions.',
      icon: 'data',
      capabilities: ['Business Intelligence', 'Data Warehousing', 'Real-time Analytics', 'Data Governance']
    },
    {
      title: 'Cybersecurity',
      description: 'Protect your enterprise with comprehensive security solutions including threat detection, incident response, and compliance management.',
      icon: 'security',
      capabilities: ['Security Audits', 'Threat Intelligence', 'Compliance Management', 'Incident Response']
    },
    {
      title: 'Process Automation',
      description: 'Streamline operations and reduce costs through intelligent process automation, RPA, and workflow optimization.',
      icon: 'automation',
      capabilities: ['RPA Implementation', 'Workflow Optimization', 'Integration Services', 'Process Mining']
    }
  ];
}
