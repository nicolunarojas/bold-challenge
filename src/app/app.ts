import { Component } from '@angular/core';
import { TopBar } from './shared/top-bar/top-bar';
import { Transactions } from './features/transactions/transactions';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TopBar, Transactions],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}