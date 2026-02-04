import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent {
  @Input() variant: 'default' | 'feature' | 'elevated' = 'default';
  @Input() hoverable = true;
  @Input() padding: 'sm' | 'md' | 'lg' = 'md';

  get cardClasses(): string {
    const baseClasses = 'card bg-white rounded-sm border transition-all duration-300';
    
    const variantClasses = {
      default: 'border-neutral-200',
      feature: 'card-feature border-2 border-primary-100',
      elevated: 'shadow-lg border-transparent'
    };

    const hoverClass = this.hoverable ? 'card-hover hover:shadow-xl hover:border-accent-300 hover:-translate-y-1' : '';
    
    const paddingClasses = {
      sm: 'p-6',
      md: 'p-8',
      lg: 'p-10'
    };

    return `${baseClasses} ${variantClasses[this.variant]} ${hoverClass} ${paddingClasses[this.padding]}`;
  }
}
