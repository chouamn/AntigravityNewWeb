import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  stats = [
    { value: '500+', label: 'Enterprise Clients' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '$2.4B', label: 'Value Delivered' },
    { value: '15+', label: 'Years of Excellence' }
  ];
}
