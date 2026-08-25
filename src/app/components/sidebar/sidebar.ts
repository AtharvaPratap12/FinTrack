import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {

  @Input() menuOpen = false;

  @Output() closeMenu = new EventEmitter<void>();

  closeSidebar(): void {
    this.closeMenu.emit();
  }

} 