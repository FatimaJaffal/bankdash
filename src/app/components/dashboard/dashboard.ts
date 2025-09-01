import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Sidebar } from '../sidebar/sidebar';
import { BalanceHistory } from '../balance-history/balance-history';
import { Header } from '../header/header';
import { CardsSection } from '../cards-section/cards-section';
import { RecentTransactions } from '../recent-transactions/recent-transactions';
import { WeeklyActivity } from '../weekly-activity/weekly-activity';
import { QuickTransfer } from '../quick-transfer/quick-transfer';
import { ExpenseStatistics } from '../expense-statistics/expense-statistics';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, Sidebar, ExpenseStatistics, Header, CardsSection, RecentTransactions, QuickTransfer, WeeklyActivity, BalanceHistory],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})

export class Dashboard {}