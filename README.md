# EventHub

Angular application that shows the events of a student association. Users can browse the events, filter them by category, see their details and choose favorites. The data is defined in the code.

## Versions

- Angular 21.2
- TypeScript 5.9
- Node.js 24

## Installation and run

```bash
npm install
npx ng serve
```

Open http://localhost:4200

## Components

- **Header**: displays the application title and the navigation menu.
- **EventList**: contains the events, the category filter and the favorites. It displays one EventCard per event.
- **EventCard**: receives an event with `input()` and displays it. It notifies EventList with `output()` when the favorites button is clicked.
- **EventDetails**: gets the id from the route and displays the matching event, or a message if the id does not exist.
- **NotFound**: displayed when the URL is unknown.
- **About**: presents the application. It is loaded lazily with `loadComponent()`.

## Features

- List of 6 events
- Category filter (Meetup has no events, so it shows the empty message)
- Add and remove favorites with a counter
- Details page
- About page
- Page not found
- Desktop and mobile layout

## Screenshots

![Events](screenshots/events.png)

![Details](screenshots/details.png)

![Empty list](screenshots/filter-empty.png)

![Mobile](screenshots/mobile.png)
