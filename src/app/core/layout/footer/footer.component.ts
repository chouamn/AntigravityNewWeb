import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  services = [
    'Digital Transformation',
    'AI & Machine Learning',
    'Cloud Solutions',
    'Data Analytics',
    'Cybersecurity',
    'Process Automation'
  ];

  company = [
    { label: 'About Us', href: '#about' },
    { label: 'Careers', href: '#careers' },
    { label: 'Leadership', href: '#leadership' },
    { label: 'Newsroom', href: '#news' }
  ];

  resources = [
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Insights', href: '#insights' },
    { label: 'White Papers', href: '#whitepapers' },
    { label: 'Research', href: '#research' }
  ];

  socialLinks = [
    { name: 'LinkedIn', icon: 'linkedin', href: '#' },
    { name: 'Twitter', icon: 'twitter', href: '#' },
    { name: 'GitHub', icon: 'github', href: '#' }
  ];
}
