import { 
  Component, 
  ContentChildren, 
  QueryList, 
  AfterContentInit, 
  signal, 
  Output, 
  EventEmitter,
  Input,
  effect,
  inject,
  Injector
} from '@angular/core';
import { Tab } from '../tab/tab';

@Component({
  selector: 'app-tab-group',
  standalone: true,
  templateUrl: './tab-group.html',
  styleUrl: './tab-group.scss'
})
export class TabGroup implements AfterContentInit {
  @ContentChildren(Tab) tabs!: QueryList<Tab>;
  @Output() tabChange = new EventEmitter<string>();
  @Input() activeTab?: string;

  activeIndex = signal(0);
  private injector = inject(Injector);

  ngAfterContentInit() {
    if (this.activeTab) {
      const index = this.tabs.toArray().findIndex(tab => tab.title === this.activeTab);
      this.selectTab(index >= 0 ? index : 0);
    } else {
      this.selectTab(0);
    }

    effect(() => {
      if (this.activeTab) {
        const index = this.tabs.toArray().findIndex(tab => tab.title === this.activeTab);
        if (index >= 0 && index !== this.activeIndex()) {
          this.selectTab(index, false); // false para no emitir evento
        }
      }
    }, { injector: this.injector });
  }

  selectTab(index: number, emitEvent: boolean = true) {
    this.tabs.forEach((tab, i) => tab.active.set(i === index));
    this.activeIndex.set(index);
    
    if (emitEvent) {
      const selectedTab = this.tabs.toArray()[index];
      this.tabChange.emit(selectedTab.title);
    }
  }
}