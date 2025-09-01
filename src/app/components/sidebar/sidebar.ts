import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface MenuItem {
  icon: string;
  label: string;
  route: string;
  active?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {
  menuItems: MenuItem[] = [
    { icon: 'house-door-fill', label: 'Dashboard', route: '/', active: true },
    { icon: 'currency-exchange', label: 'Transactions', route: '/transactions' },
    { icon: 'person-fill', label: 'Accounts', route: '/accounts' },
    { icon: 'cash-stack', label: 'Investments', route: '/investments' },
    { icon: 'credit-card-fill', label: 'Credit Cards', route: '/credit-cards' },
    { icon: 'cash-coin', label: 'Loans', route: '/loans' },
    { icon: 'wrench-adjustable', label: 'Services', route: '/services' },
    { icon: 'lightbulb-fill', label: 'My Privileges', route: '/privileges' },
    { icon: 'gear-fill', label: 'Setting', route: '/settings' }
  ];
}