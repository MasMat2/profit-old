import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'profit-system';
  selectedMenu = 'dashboard';
  openSubmenu: string | null = null;

  selectMenu(menu: string) {
    this.selectedMenu = menu;
    this.openSubmenu = null;
  }

  toggleSubmenu(submenu: string) {
    this.openSubmenu = this.openSubmenu === submenu ? null : submenu;
  }
} 