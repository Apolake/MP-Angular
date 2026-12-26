import { Component } from '@angular/core';
import { EventList } from './event-list/event-list';
import { Header } from './header/header';

@Component({
  selector: 'app-root',
  imports: [Header, EventList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
