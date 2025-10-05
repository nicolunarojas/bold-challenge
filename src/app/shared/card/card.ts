import { Component, Input } from '@angular/core';
import { TippyDirective } from '@ngneat/helipopper';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [TippyDirective],
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {
  @Input() title: string = '';
  @Input() icon: string | null = null;
  @Input() tooltipText: string | null = null;
}