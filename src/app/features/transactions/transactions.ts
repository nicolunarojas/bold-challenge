import {
  Component,
  signal,
  computed,
  effect,
  inject,
  Injector,
} from '@angular/core';
import { TippyDirective } from '@ngneat/helipopper';
import { TransactionCard } from './transaction-card/transaction-card';
import { TransactionList } from './transaction-list/transaction-list';
import { TabGroup } from '../../shared/tab-group/tab-group';
import { Tab } from '../../shared/tab/tab';
import { Button } from '../../shared/button/button';
import { Popover } from '../../shared/popover/popover';
import { Checkbox } from '../../shared/checkbox/checkbox';
import { ApiService, Transaction } from '../../core/api.service';
import { toSignal } from '@angular/core/rxjs-interop';

export type FilterOption = 'TERMINAL' | 'PAYMENT_LINK' | 'ALL';
export type TabKey = 'Hoy' | 'Esta semana' | 'Septiembre';

const STORAGE_KEY = 'transactionsFilters';
const ACTIVE_TAB_KEY = 'transactionsActiveTab';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [TransactionCard, TransactionList, TabGroup, Tab, Button, Checkbox, TippyDirective],
  templateUrl: './transactions.html',
  styleUrl: './transactions.scss',
})
export class Transactions {
  Popover = Popover;
  private injector = inject(Injector);
  private apiService = inject(ApiService);

  // Estado de la pestaña activa sacado del localStorage
  activeTab = signal<TabKey>(this.loadActiveTabFromStorage());

  // Filtros iniciales por pestaña
  private readonly initialFilters: Record<TabKey, FilterOption> = {
    Hoy: 'ALL',
    'Esta semana': 'ALL',
    Septiembre: 'ALL',
  };

  // Filtro seleccionado por pestaña
  filtersByTab = signal<Record<TabKey, FilterOption>>(
    this.loadFiltersFromStorage()
  );

  // Filtro temporal mientras el popover de Tippy esté abierto
  tempFilter = signal<FilterOption>(this.filtersByTab()[this.activeTab()]);

  // Filtro de la pestaña actual ya aplicado
  currentFilter = computed(() => this.filtersByTab()[this.activeTab()]);

  // Deshabilitar el botón de aplicar si no hay cambios en los filtros para mejor UX
  applyDisabled = computed(() => {
    return this.tempFilter() === this.currentFilter();
  });

  // Término de búsqueda de la tabla
  searchTerm = signal<string>('');

  // Transacciones cargadas desde el API de Bold
  private transactionsResponse = toSignal(this.apiService.getTransactions());
  
  // Todas las transacciones sin filtrar
  allTransactions = computed(() => {
    return this.transactionsResponse()?.data || [];
  });

  // Transacciones filtradas por fecha, tipo y la búsqueda
  filteredTransactions = computed(() => {
    let transactions = this.allTransactions();
    const tab = this.activeTab();
    const filter = this.currentFilter();
    const search = this.searchTerm().toLowerCase();
    
    // Filtrar por fecha según la pestaña
    transactions = this.filterByDate(transactions, tab);
    
    // Filtrar por tipo de transacción
    if (filter !== 'ALL') {
      transactions = transactions.filter(t => t.salesType === filter);
    }
    
    // Filtrar por búsqueda
    if (search) {
      transactions = transactions.filter(t => 
        t.id.toLowerCase().includes(search) ||
        t.status.toLowerCase().includes(search) ||
        t.paymentMethod.toLowerCase().includes(search) ||
        t.amount.toString().includes(search) ||
        t.transactionReference.toString().includes(search)
      );
    }
    
    return transactions;
  });

  constructor() {
    // Inicializar filtro temporal con la pestaña activa cargada
    this.tempFilter.set(this.filtersByTab()[this.activeTab()]);

    // Persistir en localStorage los filtros
    effect(() => {
      const filters = this.filtersByTab();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
    }, { injector: this.injector });

    // Persistir en localStorage la pestaña activa
    effect(() => {
      const tab = this.activeTab();
      localStorage.setItem(ACTIVE_TAB_KEY, tab);
    }, { injector: this.injector });
  }

  // Filtrar transacciones por fecha según la pestaña
  private filterByDate(transactions: Transaction[], tab: TabKey): Transaction[] {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayEnd = new Date(todayStart);
    todayEnd.setDate(todayEnd.getDate() + 1);

    switch (tab) {
      case 'Hoy': {
        return transactions.filter(t => {
          const tDate = new Date(t.createdAt);
          return tDate >= todayStart && tDate < todayEnd;
        });
      }

      case 'Esta semana': {
        // Últimos 7 días incluyendo hoy
        const weekAgo = new Date(todayStart);
        weekAgo.setDate(todayStart.getDate() - 6); // 6 días atrás + hoy = 7 días
        const weekEnd = new Date(todayEnd);
        return transactions.filter(t => {
          const tDate = new Date(t.createdAt);
          return tDate >= weekAgo && tDate < weekEnd;
        });
      }

      case 'Septiembre': {
        const septStart = new Date(2025, 8, 1);  // 1 de septiembre del 2025
        const septEnd = new Date(2025, 9, 1);    // 1 de octubre del 2025
        return transactions.filter(t => {
          const tDate = new Date(t.createdAt);
          return tDate >= septStart && tDate < septEnd;
        });
      }

      default:
        return transactions;
    }
  }

  // Cargar pestaña activa desde el localStorage
  private loadActiveTabFromStorage(): TabKey {
    try {
      const saved = localStorage.getItem(ACTIVE_TAB_KEY);
      if (saved && this.isValidTab(saved)) {
        return saved;
      }
    } catch (error) {
      console.warn('Error al cargar pestaña activa desde localStorage:', error);
    }
    return 'Hoy';
  }

  // Cargar todos los filtros desde el localStorage
  private loadFiltersFromStorage(): Record<TabKey, FilterOption> {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (this.isValidFilterStructure(parsed)) {
          return parsed;
        }
      }
    } catch (error) {
      console.warn('Error al cargar filtros desde localStorage:', error);
    }
    return structuredClone(this.initialFilters);
  }

  // Validar estructura de filtros
  private isValidFilterStructure(data: any): boolean {
    const tabs: TabKey[] = ['Hoy', 'Esta semana', 'Septiembre'];
    const validFilters: FilterOption[] = ['TERMINAL', 'PAYMENT_LINK', 'ALL'];
    
    return tabs.every(tab => 
      data[tab] && validFilters.includes(data[tab])
    );
  }

  // Validar si el string es una pestaña válida
  private isValidTab(tab: string): tab is TabKey {
    return tab === 'Hoy' || tab === 'Esta semana' || tab === 'Septiembre';
  }

  // Listener para el cambio de pestaña
  onTabChange(tabTitle: string): void {
    if (this.isValidTab(tabTitle)) {
      this.activeTab.set(tabTitle);
      this.tempFilter.set(this.filtersByTab()[tabTitle]);
    }
  }

  // Listener para el cambio de filtro para que actue como radio butotn
  onFilterChange(filter: FilterOption, checked: boolean): void {
    if (checked) {
      this.tempFilter.set(filter);
    }
  }

  // Aplicar los filtros al hacer click en el botón de aplicar
  applyFilters = (): void => {
    const currentTab = this.activeTab();
    const allFilters = { ...this.filtersByTab() };
    allFilters[currentTab] = this.tempFilter();
    
    this.filtersByTab.set(allFilters);
  };

  // Resetear checkbox si se cierra el popover de Tippy sin aplicar
  resetTempFilter(): void {
    this.tempFilter.set(this.currentFilter());
  }

  // Actualizar la búsqueda con el campo
  onSearchChange(term: string): void {
    this.searchTerm.set(term);
  }
}