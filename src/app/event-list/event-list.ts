import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EventCard } from '../event-card/event-card';
import { EventModel } from '../event.model';

export const EVENTS: EventModel[] = [
  {
    id: 1,
    title: 'Angular Workshop',
    category: 'Workshop',
    date: '2027-01-20',
    place: 'Lab 3',
    price: 0,
    imageUrl: 'assets/angular.jpg',
    description: 'Build a first Angular application with components and signals.',
  },
  {
    id: 2,
    title: 'Git Workshop',
    category: 'Workshop',
    date: '2027-02-03',
    place: 'Lab 1',
    price: 5,
    imageUrl: 'assets/git.jpg',
    description: 'Learn commits, branches and merges.',
  },
  {
    id: 3,
    title: 'Web Security Talk',
    category: 'Talk',
    date: '2027-02-17',
    place: 'Auditorium',
    price: 0,
    imageUrl: 'assets/security.jpg',
    description: 'The most common security problems on the web.',
  },
  {
    id: 4,
    title: 'Career Talk',
    category: 'Talk',
    date: '2027-03-10',
    place: 'Auditorium',
    price: 3,
    imageUrl: 'assets/career.jpg',
    description: 'Engineers talk about their first job.',
  },
  {
    id: 5,
    title: 'Hackathon',
    category: 'Competition',
    date: '2027-04-10',
    place: 'Library',
    price: 10,
    imageUrl: 'assets/hackathon.jpg',
    description: 'Create a project in one day with a team of four.',
  },
  {
    id: 6,
    title: 'Chess Tournament',
    category: 'Competition',
    date: '2027-04-24',
    place: 'Student Club',
    price: 2,
    imageUrl: 'assets/chess.jpg',
    description: 'A chess tournament open to all students.',
  },
];

const favorites = signal<number[]>([]);

@Component({
  selector: 'app-event-list',
  imports: [EventCard, FormsModule],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  events = signal(EVENTS);
  favorites = favorites;
  categories = ['All', 'Workshop', 'Talk', 'Competition', 'Meetup'];
  category = signal('All');
  filteredEvents = computed(() =>
    this.events().filter((e) => this.category() === 'All' || e.category === this.category()),
  );

  toggleFavorite(id: number) {
    if (this.favorites().includes(id)) {
      this.favorites.update((ids) => ids.filter((i) => i !== id));
    } else {
      this.favorites.update((ids) => [...ids, id]);
    }
  }
}
