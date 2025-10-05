import { 
  Component, 
  Input, 
  Output, 
  EventEmitter, 
  signal,
  OnChanges,
  SimpleChanges
} from '@angular/core';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  templateUrl: './checkbox.html',
  styleUrl: './checkbox.scss'
})
export class Checkbox implements OnChanges {
  @Input() label: string = '';
  @Input() value: string = '';
  @Input() checked = false;
  @Input() radioMode = false;
  @Output() changed = new EventEmitter<boolean>();

  isChecked = signal(false);

  ngOnChanges(changes: SimpleChanges) {
    if (changes['checked']) {
      this.isChecked.set(this.checked);
    }
  }

  toggle() {
    if (this.radioMode && this.isChecked()) {
      return;
    }
    
    const newValue = !this.isChecked();
    this.isChecked.set(newValue);
    this.changed.emit(newValue);
  }
}