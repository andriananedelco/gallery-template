# GalleryTemplate

A photo library app built with **Angular 21** (standalone components, signals, and built-in control flow).

## Features

- Infinite scroll photostream at `/` (custom Intersection Observer directive)
- Favorites library at `/favorites` (persisted in localStorage)
- Single photo view at `/photos/:id`
- Angular Material UI
- Unit tests included

## Prerequisites

- Node.js 20+
- npm

## Setup

```bash
npm install
```

## Development

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Build

```bash
npm run build
```

## Tests

```bash
npm test
```

## Stack

- Angular 21 standalone bootstrap (`bootstrapApplication`)
- Signals for component and service state
- `@if` / `@for` template control flow
- Angular Material 21
- Picsum API with simulated 200–300ms delay
