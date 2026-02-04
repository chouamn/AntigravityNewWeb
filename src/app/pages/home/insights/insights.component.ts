import { Component } from '@angular/core';

interface Insight {
  type: string;
  title: string;
  description: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image?: string;
}

@Component({
  selector: 'app-insights',
  templateUrl: './insights.component.html',
  styleUrls: ['./insights.component.css']
})
export class InsightsComponent {
  insights: Insight[] = [
    {
      type: 'Research Report',
      title: 'The State of Enterprise AI Adoption in 2026',
      description: 'Comprehensive analysis of AI implementation patterns, ROI metrics, and success factors across 500+ global enterprises.',
      author: 'Dr. Sarah Chen',
      date: 'January 2026',
      readTime: '12 min read',
      category: 'AI & Machine Learning'
    },
    {
      type: 'White Paper',
      title: 'Cloud Cost Optimization: A Strategic Framework',
      description: 'Proven methodologies for reducing cloud infrastructure costs by 30-40% while maintaining performance and security.',
      author: 'Michael Rodriguez',
      date: 'December 2025',
      readTime: '18 min read',
      category: 'Cloud Solutions'
    },
    {
      type: 'Case Study Brief',
      title: 'Healthcare Interoperability: Lessons from a $2B Implementation',
      description: 'Key insights from implementing FHIR-based interoperability across 200+ healthcare facilities.',
      author: 'Dr. Amit Patel',
      date: 'January 2026',
      readTime: '8 min read',
      category: 'Healthcare'
    },
    {
      type: 'Industry Analysis',
      title: 'The Future of Financial Services: 2026-2030 Outlook',
      description: 'Strategic trends shaping the next generation of banking, insurance, and capital markets technology.',
      author: 'Jennifer Liu',
      date: 'December 2025',
      readTime: '15 min read',
      category: 'Financial Services'
    }
  ];
}
