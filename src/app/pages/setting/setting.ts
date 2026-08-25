import { Component } from '@angular/core';
import { ThemeService } from '../../services/theme';

@Component({
  imports: [],
  selector: 'app-setting',
  styleUrl: './setting.css',
  templateUrl: './setting.html',
})
export class Setting {

  darkMode = false;

  constructor( private themeService: ThemeService ) {
    this.darkMode = this.themeService.isDarkMode();
  }

  toggleDarkMode(): void {
    this.themeService.toggleTheme();
    this.darkMode = this.themeService.isDarkMode();
  }

}
