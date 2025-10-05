import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../enviroments/environment';

/**
 * Interfaz que define la estructura de una transacción procesada.
 *
 * @interface Transaction
 * @prop {string} id - ID de la transacción
 * @prop {string} status - Status de la transacción
 * @prop {string} paymentMethod - Método de pago
 * @prop {string} salesType - Tipo de canal o tipo de venta
 * @prop {number} createdAt - Fecha en timestamp
 * @prop {number} transactionReference - Últimos 4 dígitos de la tarjeta
 * @prop {number} amount - Monto de cada transacción
 * @prop {string} franchise - Franquicia de la tarjeta utilizada
 */
export interface Transaction {
  id: string;
  status: 'SUCCESSFUL' | 'REJECTED';
  paymentMethod: 'CARD' | 'NEQUI' | 'BANCOLOMBIA' | 'DAVIPLATA' | 'PSE';
  salesType: 'TERMINAL' | 'PAYMENT_LINK';
  createdAt: number;
  transactionReference: number;
  amount: number;
  franchise?: 'VISA' | 'MASTERCARD';
}

export interface TransactionsResponse {
  data: Transaction[];
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getTransactions(): Observable<TransactionsResponse> {
    return this.http.get<TransactionsResponse>(`${this.apiUrl}`);  
  }
}