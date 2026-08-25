import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {

    private readonly storageKey = 'fintrack_dark_mode';

    private darkMode = false;

    constructor() {
        this.loadTheme();
    }

    private loadTheme(): void {

        const savedTheme  = localStorage.getItem(this.storageKey);
        this.darkMode = savedTheme === 'true';
        this.applyTheme();
    }

    toggleTheme(): void {

        this.darkMode = !this.darkMode;
        localStorage.setItem(
            this.storageKey,
            String(this.darkMode)
        );

        this.applyTheme();
    }

    isDarkMode(): boolean {
        return this.darkMode;
    }

    private applyTheme(): void {
        
        document.documentElement.classList.toggle(
            'dark-mode',
            this.darkMode
        );
    }

}
