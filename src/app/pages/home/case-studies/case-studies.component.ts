import { Component } from '@angular/core';

interface CaseStudy {
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
}

@Component({
  selector: 'app-case-studies',
  templateUrl: './case-studies.component.html',
  styleUrls: ['./case-studies.component.css']
})
export class CaseStudiesComponent {
  caseStudies: CaseStudy[] = [
    {
      client: 'Global Financial Institution',
      industry: 'Financial Services',
      challenge: 'Legacy core banking system causing operational inefficiencies and limiting new product launches',
      solution: 'Designed and implemented a cloud-native microservices architecture with real-time transaction processing and AI-powered fraud detection',
      outcomes: [
        'Reduced transaction processing time from 24 hours to real-time',
        'Detected 40% more fraudulent transactions with 95% accuracy',
        'Enabled launch of 15 new digital products in first year'
      ],
      metrics: [
        { label: 'Cost Reduction', value: '35%' },
        { label: 'System Uptime', value: '99.99%' },
        { label: 'ROI Timeline', value: '18 months' }
      ],
      tags: ['Cloud Migration', 'AI/ML', 'Digital Transformation']
    },
    {
      client: 'Leading Healthcare Provider',
      industry: 'Healthcare',
      challenge: 'Fragmented patient data across 200+ facilities preventing coordinated care and driving up costs',
      solution: 'Built unified patient data platform with FHIR interoperability, real-time analytics, and predictive care models',
      outcomes: [
        'Unified patient records across all facilities',
        'Reduced duplicate testing by 28%',
        'Improved care coordination and patient satisfaction scores by 42%'
      ],
      metrics: [
        { label: 'Cost Savings', value: '$120M annually' },
        { label: 'Data Integration', value: '200+ systems' },
        { label: 'Patient Satisfaction', value: '+42%' }
      ],
      tags: ['Data Integration', 'Healthcare IT', 'Analytics']
    },
    {
      client: 'Fortune 100 Retailer',
      industry: 'Retail',
      challenge: 'Inventory management inefficiencies leading to stockouts and overstock situations across 2,000+ stores',
      solution: 'Deployed ML-powered demand forecasting and inventory optimization platform integrated with POS and supply chain systems',
      outcomes: [
        'Reduced stockouts by 65% during peak seasons',
        'Decreased excess inventory by $450M annually',
        'Improved inventory turnover ratio by 31%'
      ],
      metrics: [
        { label: 'Stockout Reduction', value: '65%' },
        { label: 'Inventory Savings', value: '$450M' },
        { label: 'Forecast Accuracy', value: '94%' }
      ],
      tags: ['Machine Learning', 'Supply Chain', 'Predictive Analytics']
    }
  ];

  selectedStudy = 0;

  selectStudy(index: number): void {
    this.selectedStudy = index;
  }
}
