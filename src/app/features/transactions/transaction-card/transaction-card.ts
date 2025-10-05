import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from '../../../shared/card/card';
import { Transaction } from '../../../core/api.service';

@Component({
  selector: 'app-transaction-card',
  standalone: true,
  imports: [Card, CommonModule],
  templateUrl: './transaction-card.html',
  styleUrl: './transaction-card.scss',
})
export class TransactionCard {
  @Input() activeTab: string = ''; // 'Hoy', 'Esta semana', 'Septiembre'
  @Input() transactions: Transaction[] = [];
  
  sumTransactions(): number {
    return this.transactions.reduce((sum, transaction) => sum + transaction.amount, 0);
  }

  getDate(): string {
    const today = new Date();

    switch (this.activeTab) {
      case 'Hoy': {
        // Fecha de hoy
        const day = today.getDate();
        const month = today.toLocaleString('es-ES', { month: 'long' });
        const year = today.getFullYear();
        return `${day} de ${month} ${year}`;
      }

      case 'Esta semana':
        return 'Últimos 7 días';

      case 'Septiembre':
        return 'Septiembre 2025';

      default:
        return '';
    }
  }
}