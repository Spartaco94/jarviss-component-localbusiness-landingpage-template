import { HeroComponent } from './components/hero.js';
import { ServicesComponent } from './components/services.js';
import { BookingComponent } from './components/booking.js';
import { ReviewsComponent } from './components/reviews.js';

class LocalBusinessApp {
    constructor() {
        this.initComponents();
        this.bindEvents();
    }

    initComponents() {
        new HeroComponent('#hero-section');
        new ServicesComponent('#services');
        new BookingComponent('#booking');
        new ReviewsComponent('#reviews');
    }

    bindEvents() {
        // Gestione eventi globali
        document.addEventListener('DOMContentLoaded', () => {
            this.setupResponsiveness();
        });
    }

    setupResponsiveness() {
        // Logica responsive
        window.addEventListener('resize', () => {
            // Adattamenti layout
        });
    }
}

new LocalBusinessApp();