import { Component } from '@angular/core';

@Component({
  selector: 'app-average-card',
  imports: [],
  templateUrl: './average-card.html',
  styleUrl: './average-card.scss'
})
export class AverageCard {
  averageMoodIcon = 'assets/icons/icon-neutral-white.svg';
  averageMood = 'Neutral';
  moodTrend = 'assets/icons/icon-trend-same.svg';
  moodSummary = 'Same as the previous 5 check-ins';
  averageSleep = '5-6 Hours';
  sleepTrend = 'assets/icons/icon-trend-increase.svg';
  sleepSummary = 'Increase from the previous 5 check-ins';
}
