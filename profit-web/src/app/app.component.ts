import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'Pro-Fit Management';
  currentTime = new Date();
  private timeSubscription: Subscription = new Subscription();
  
  // Accordion state management
  accordionStates: { [key: string]: boolean } = {
    admin: false,
    ventas: false
  };

  ngOnInit() {
    // Update time every minute
    this.timeSubscription = interval(60000).subscribe(() => {
      this.currentTime = new Date();
    });
  }

  ngOnDestroy() {
    this.timeSubscription.unsubscribe();
  }

  toggleAccordion(key: string): void {
    this.accordionStates[key] = !this.accordionStates[key];
  }

  isAccordionOpen(key: string): boolean {
    return this.accordionStates[key] || false;
  }
}
