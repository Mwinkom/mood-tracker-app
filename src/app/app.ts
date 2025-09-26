import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header';
import { MoodAnalytics } from './features/mood-analytics/mood-analytics';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, MoodAnalytics, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mood-tracker-app');
  username= 'Mildred';
  d = new Date();

  constructor(){
  }

  displayModal(){
    console.log('Modal Clicked')
  }

}
