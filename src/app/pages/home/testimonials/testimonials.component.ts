import { Component } from '@angular/core';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  companyLogo?: string;
}

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent {
  testimonials: Testimonial[] = [
    {
      quote: "AlgoTech Solutions transformed our legacy infrastructure into a modern, cloud-native platform that processes over 10 million transactions daily. Their technical expertise and strategic guidance were instrumental in our digital transformation journey.",
      author: "David Martinez",
      role: "Chief Technology Officer",
      company: "Global Financial Services Corp"
    },
    {
      quote: "The predictive analytics platform developed by AlgoTech reduced our operational costs by $120M annually while significantly improving patient care outcomes. Their team's deep healthcare domain knowledge made all the difference.",
      author: "Dr. Emily Thompson",
      role: "VP of Health Informatics",
      company: "Premier Healthcare Network"
    },
    {
      quote: "Working with AlgoTech on our supply chain optimization project delivered results beyond our expectations. The ML-powered forecasting system reduced stockouts by 65% and improved our inventory efficiency dramatically.",
      author: "James Chen",
      role: "Chief Operations Officer",
      company: "National Retail Group"
    },
    {
      quote: "AlgoTech's cybersecurity assessment and implementation not only strengthened our security posture but also achieved full regulatory compliance across all jurisdictions. Their expertise in enterprise security is unmatched.",
      author: "Sarah Johnson",
      role: "Chief Information Security Officer",
      company: "International Banking Consortium"
    }
  ];

  clientLogos = [
    'Fortune 100 Technology',
    'Global Banking Leader',
    'Healthcare Innovation',
    'Retail Excellence',
    'Energy Transformation',
    'Telecom Pioneer',
    'Manufacturing 4.0',
    'Financial Services'
  ];
}
