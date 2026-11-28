import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-topbar',
  styleUrl: './topbar.css',
  templateUrl: './topbar.html',
})
export class Topbar {
  readonly menuOpened = output<void>();

  openMenu(): void {
    this.menuOpened.emit();
  }
}
