import { Component, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Card } from '../../../shared/card/card';
import { Transaction } from '../../../core/api.service';
import { TransactionModal } from '../../../shared/modal/modal';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [Card, TransactionModal, CommonModule, FormsModule],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.scss'
})
export class TransactionList {
  @Input() activeTab: string = ''; // 'Hoy', 'Esta semana', 'Septiembre'
  @Input() transactions: Transaction[] = [];
  @Output() searchChange = new EventEmitter<string>();

  @ViewChild(TransactionModal) modal!: TransactionModal;
  
  searchTerm = '';

  // Obtener icono para el tipo de la transacción
  getTransactionTypeIcon(salesType: string): string {
    return salesType === 'PAYMENT_LINK' 
      ? 'ph ph-link' 
      : 'ph ph-contactless-payment';
  }

  // Obtener texto del estado
  getStatusText(status: string): string {
    return status === 'SUCCESSFUL' 
      ? 'Cobro exitoso' 
      : 'Cobro no realizado';
  }

  // Obtener texto del tipo de pago
  getPaymentTypeText(type: string): string {
    switch (type) {
      case 'TERMINAL':
        return 'Pago en terminal';
      case 'PAYMENT_LINK':
        return 'Link de pagos';
      default:
        return 'Otro';
    }
  }

  // Obtener icono de cada método de pago
  getPaymentMethodIcon(paymentMethod: string, franchise?: string): string {
    switch (paymentMethod) {
      case 'BANCOLOMBIA':
        return '/img/icon_payment_bancolombia.png';
      case 'NEQUI':
        return '/img/icon_payment_nequi.png';
      case 'DAVIPLATA':
        return '/img/icon_payment_daviplata.png';
      case 'PSE':
        return '/img/icon_payment_pse.png';
      case 'CARD':
        if (franchise === 'VISA') {
          return '/img/icon_payment_visa.png';
        } else if (franchise === 'MASTERCARD') {
          return '/img/icon_payment_mastercard.png';
        }
        return '/img/icon_payment_card.png';
      default:
        return '/img/icon_payment_default.png';
    }
  }

  // Obtener los 4 últimos digitos de las tarjetas o solo el método de pago
  getPaymentMethodText(paymentMethod: string, transactionReference?: number): string {
    const reference = transactionReference?.toString();
    if (paymentMethod === 'CARD' && reference) {
      return `**** ${reference}`;
    } else {
      // Mostrar el método de pago completo si no es tarjeta
      return paymentMethod;
    }
  }

  // Manejo del texto de la búsqueda
  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm = value;
    this.searchChange.emit(value);
  }

  // Abrir modal con los detalles de la transacción
  openTransactionDetail(transaction: Transaction): void {
    if (this.modal) {
      // Configurar datos del modal
      this.modal.title = this.getStatusText(transaction.status);
      this.modal.amount = transaction.amount;
      this.modal.date = transaction.createdAt;
      this.modal.status = transaction.status;
      this.modal.transactionId = transaction.id;
      this.modal.methodIcon = this.getPaymentMethodIcon(transaction.paymentMethod, transaction.franchise);
      this.modal.methodText = this.getPaymentMethodText(transaction.paymentMethod, transaction.transactionReference);
      this.modal.paymentTypeIcon = `<i class="${this.getTransactionTypeIcon(transaction.salesType)}"></i>`;
      this.modal.paymentTypeLabel = this.getPaymentTypeText(transaction.salesType);
      
      // Abrir el modal
      this.modal.open();
    }
  }
}