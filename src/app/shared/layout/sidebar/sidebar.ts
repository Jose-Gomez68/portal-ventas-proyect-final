import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  readonly mobileOpen = input(false);
  readonly closed = output<void>();

  close(): void {
    this.closed.emit();
  }
}
