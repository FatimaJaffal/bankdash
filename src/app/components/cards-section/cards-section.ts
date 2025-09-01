import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Card {
  id: string;
  type: string;
  balance: string;
  cardNumber: string;
  validThru: string;
  cardHolder: string;
  isActive: boolean;
}

@Component({
  selector: 'app-cards-section',
  imports: [CommonModule],
  templateUrl: './cards-section.html',
  styleUrl: './cards-section.scss'
})

export class CardsSection {
  cards: Card[] =[
    {
      id: '1',
      type: 'CARD HOLDER',
      balance: '$5,756',
      cardNumber: '3778 **** **** 1234',
      validThru: '12/22',
      cardHolder: 'Eddy Cusuma',
      isActive: true
    },
    {
      id: '2',
      type: 'CARD HOLDER',
      balance: '$5,756',
      cardNumber: '3778 **** **** 1234',
      validThru: '12/22',
      cardHolder: 'Eddy Cusuma',
      isActive: false
    }
  ];
}
