import { Component } from '@angular/core';

@Component({
  selector: 'app-mood-card',
  imports: [],
  templateUrl: './mood-card.html',
  styleUrl: './mood-card.scss'
})
export class MoodCard {
  mood = 'Very Happy';
  moodIcon = 'assets/icons/happy-face.png';
}
