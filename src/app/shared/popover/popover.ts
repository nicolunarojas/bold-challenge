import { Component, Input, TemplateRef } from '@angular/core';
import { injectTippyRef } from '@ngneat/helipopper';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-popover',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './popover.html',
  styleUrl: './popover.scss'
})
export class Popover {
  @Input() title: string = '';
  @Input() contentTemplate: TemplateRef<unknown> | null = null;

  tippy = injectTippyRef();
  
  constructor() {}

  ngOnInit() {
    // Recibir la data desde [tpData]
    const { title = 'Filtros', contentTemplate = null } = this.tippy.data ?? {};
    this.title = title;
    this.contentTemplate = contentTemplate;
  }

  close() {
    this.tippy.hide();
  }
}