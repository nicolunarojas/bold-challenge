import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  templateUrl: './button.html',
  styleUrl: './button.scss'
})
export class Button {
  @Input() text: string = '';
  @Input() icon: string | null = null;
  @Input() type: 'default' | 'surface' = 'default';
  @Input() disabled: boolean = false;
  @Input() onClick: () => void = () => {};

  handleClick() {
    if (!this.disabled) this.onClick();
  }
}