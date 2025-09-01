import { Component } from '@angular/core';

export interface QuickTransferUser {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

@Component({
  selector: 'app-quick-transfer',
  imports: [],
  templateUrl: './quick-transfer.html',
  styleUrls: ['./quick-transfer.scss']
})
export class QuickTransfer {
  users: QuickTransferUser[] = [
    {
      id: '1',
      name: 'Livia Bator',
      role: 'CEO',
      avatar: 'assets/avatar3.jpg'
    },
    {
      id: '2',
      name: 'Randy Press',
      role: 'Director',
      avatar: 'assets/avatar2.jpg'
    },
    {
      id: '3',
      name: 'Workman',
      role: 'Designer',
      avatar: 'assets/avatar1.jpg'
    }
  ];
}