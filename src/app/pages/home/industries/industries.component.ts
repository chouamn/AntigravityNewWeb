import { Component } from '@angular/core';

interface Industry {
  name: string;
  description: string;
  icon: string;
  solutions: string[];
}

@Component({
  selector: 'app-industries',
  templateUrl: './industries.component.html',
  styleUrls: ['./industries.component.css']
})
export class IndustriesComponent {
  industries: Industry[] = [
    {
      name: 'Financial Services',
      description: 'Digital banking platforms, risk management systems, and regulatory compliance solutions for banks, insurance, and fintech companies.',
      icon: 'finance',
      solutions: ['Core Banking Modernization', 'Fraud Detection AI', 'Regulatory Compliance', 'Open Banking APIs']
    },
    {
      name: 'Healthcare & Life Sciences',
      description: 'Patient data platforms, clinical analytics, and interoperability solutions that improve care delivery and operational efficiency.',
      icon: 'healthcare',
      solutions: ['EHR Integration', 'Clinical Decision Support', 'Telehealth Platforms', 'Medical IoT']
    },
    {
      name: 'Retail & E-Commerce',
      description: 'Omnichannel experiences, inventory optimization, and personalization engines that drive customer engagement and revenue growth.',
      icon: 'retail',
      solutions: ['Customer 360 Platforms', 'Supply Chain Optimization', 'Recommendation Engines', 'POS Modernization']
    },
    {
      name: 'Manufacturing',
      description: 'Smart factory solutions, predictive maintenance, and supply chain digitization for Industry 4.0 transformation.',
      icon: 'manufacturing',
      solutions: ['IoT & Edge Computing', 'Predictive Maintenance', 'Digital Twin', 'MES Integration']
    },
    {
      name: 'Energy & Utilities',
      description: 'Grid modernization, asset management, and sustainability solutions for traditional and renewable energy providers.',
      icon: 'energy',
      solutions: ['Smart Grid Solutions', 'Asset Performance Management', 'Energy Trading Platforms', 'Carbon Analytics']
    },
    {
      name: 'Telecommunications',
      description: '5G infrastructure, network automation, and customer experience platforms for telecom operators and service providers.',
      icon: 'telecom',
      solutions: ['Network Automation', '5G Core Implementation', 'BSS/OSS Modernization', 'IoT Connectivity']
    }
  ];
}
