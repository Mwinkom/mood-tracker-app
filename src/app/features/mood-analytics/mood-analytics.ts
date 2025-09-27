import { Component } from '@angular/core';
import { MoodCard } from '../mood-card/mood-card';
import { ReflectionCard } from '../reflection-card/reflection-card';
import { SleepCard } from '../sleep-card/sleep-card';
import { AverageCard } from '../average-card/average-card';
import { TrendsCard } from '../trends-card/trends-card';

@Component({
  selector: 'app-mood-analytics',
  imports: [MoodCard, ReflectionCard, SleepCard, AverageCard, TrendsCard],
  templateUrl: './mood-analytics.html',
  styleUrl: './mood-analytics.scss'
})
export class MoodAnalytics {

}
