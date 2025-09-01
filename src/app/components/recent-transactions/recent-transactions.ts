import { Component } from '@angular/core';

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw';
  title: string;
  date: string;
  amount: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-recent-transactions',
  imports: [],
  templateUrl: './recent-transactions.html',
  styleUrls: ['./recent-transactions.scss']
})
export class RecentTransactions {
  transactions: Transaction[] = [
    {
      id: '1',
      type: 'deposit',
      title: 'Deposit from my Card',
      date: '28 January 2021',
      amount: '-$850',
      icon: 'credit-card',
      color: 'warning'
    },
    {
      id: '2',
      type: 'deposit',
      title: 'Deposit Paypal',
      date: '25 January 2021',
      amount: '+$2,500',
      icon: 'paypal',
      color: 'primary'
    },
    {
      id: '3',
      type: 'withdraw',
      title: 'Jemi Wilson',
      date: '21 January 2021',
      amount: '+$5,400',
      icon: 'user',
      color: 'success'
    }
  ];

  getIconClass(icon: string): string {
    const iconMap: { [key: string]: string } = {
      'credit-card': 'bi-credit-card',
      'paypal': 'bi-paypal',
      'user': 'bi-coin'
    };
    return iconMap[icon] || 'bi-circle';
  }

  getAmountClass(amount: string): string {
    return amount.startsWith('+') ? 'amount-positive' : 'amount-negative';
  }
}
