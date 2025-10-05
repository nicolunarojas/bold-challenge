import { Component, Input, signal, TemplateRef, ContentChild } from '@angular/core';

@Component({
  selector: 'app-tab',
  standalone: true,
  template: ''
})
export class Tab {
  @Input() title: string = '';
  @ContentChild(TemplateRef) content!: TemplateRef<any>;
  active = signal(false);
}