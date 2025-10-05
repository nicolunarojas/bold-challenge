import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-transaction-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.html',
  styleUrl: './modal.scss'
})
export class TransactionModal {
  /** Datos de la transacción */
  @Input() title: string = '';
  @Input() amount: number = 0;
  @Input() date: number = 0;
  @Input() status: string = '';
  @Input() transactionId: string = '';
  @Input() methodIcon: string = '';
  @Input() methodText: string = '';
  @Input() paymentTypeIcon: string = '';
  @Input() paymentTypeLabel: string = '';

  isVisible = signal(false);

  open() {
    this.isVisible.set(true);
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.isVisible.set(false);
    document.body.style.overflow = '';
  }
}