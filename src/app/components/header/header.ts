import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  imports: [CommonModule, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})

export class Header {
  pageTitle = signal('Overview');
  searchQuery = signal('');
  notificationCount = signal(3);
  userName = signal('John Doe');
  userAvatar = signal('assets/avatar1.jpg');
  sidebarVisible = signal(false);

  toggleSidebar() {
    this.sidebarVisible.update(visible => !visible);
  }

  onSearch(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchQuery.set(target.value);
  }

  openSettings() {
    console.log('Opening settings...');
  }

  showNotifications() {
    console.log('Showing notifications...');
  }

  showUserMenu() {
    console.log('Showing user menu...');
  }
  
}
