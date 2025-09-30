import { Component } from '@angular/core';

@Component({
  selector: 'app-reflection-card',
  imports: [],
  templateUrl: './reflection-card.html',
  styleUrl: './reflection-card.scss'
})
export class ReflectionCard {
  feelings = ['Grateful', 'Optimistic'];
  journalEntry = 'Woke up early and finally tackled a big project!'
}
