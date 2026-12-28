# Flashcardia Build Document

Version 1 · December 28, 2026

## 1. Overview

Flashcardia is a personal flashcard app for Android, built with React Native. It has one user, works fully offline and needs no account. The visual style is pixel art, with the Flashcardia name and lightning-bolt logo at the top of the home screen.

Storyboard: [Flashcardia storyboard](https://claude.ai/artifact/1jvAjc8B3brxcujuhF5y4W). Where the storyboard and this document disagree, follow this document.

**Not in version 1:** accounts, cloud sync, spaced repetition and study reminders.

## 2. Technology

- Expo, TypeScript (strict) and Expo Router
- Plain React Native styling with one theme file
- `expo-sqlite` for data and `expo-file-system` for images
- `expo-image-picker` and `expo-image-manipulator` for card images
- `expo-speech` for text to speech and `expo-audio` for sound effects
- `expo-document-picker` and `expo-sharing` for import and export
- `fflate` for ZIP files and `papaparse` for CSV
- Jest, ESLint and GitHub Actions for checks

## 3. User stories

| # | Story | Done when |
| --- | --- | --- |
| 1 | Manage decks | Create, rename and delete work and survive a restart. Delete asks first |
| 2 | Manage cards | Each side accepts text, an image or both. Images can be replaced or removed |
| 3 | Organize | Favorite, search and sort by recent or A to Z |
| 4 | Select several cards | Long-press starts selection. Cards can be moved or deleted |
| 5 | Flashcard mode | Flip, mark Know or Don’t know, undo the last mark |
| 6 | Multiple Choice mode | Pick from up to four answers and see if it is right |
| 7 | Exact Answer mode | Type an answer and have it checked |
| 8 | Study options | Choose shuffle, strictness and what happens to missed cards |
| 9 | Resume | Leaving a session saves it, and it can be continued |
| 10 | Text to speech | The speaker button reads the visible text |
| 11 | Import and export | Deck ZIP and CSV work without overwriting decks silently |
| 12 | Back up and restore | All decks can be saved to one file and restored |
| 13 | Progress | Week, month and all-time totals, accuracy, streak, chart, most missed and history |
| 14 | Appearance | System, Light or Dark, plus five color themes |
| 15 | Sounds and motion | Sounds can be turned off. Motion follows the phone’s reduce motion setting |

## 4. Rules

### Studying

- **Repeat:** missed cards return until all are known.
- **List:** each card shows once, then missed cards are listed.
- **Review after:** each card shows once, then missed cards get a second round.
- The score counts only the first answer for each card.
- Multiple Choice needs at least two different text answers in the deck.
- Multiple Choice and Exact Answer skip cards without a text answer.

### Exact Answer checking

- **Relaxed (default):** ignores capitals and extra spaces.
- **Strict:** must match exactly.
- **Typo-friendly:** relaxed, plus one wrong, missing or extra letter in answers of five or more characters.
- A card may have several accepted answers. Any one of them counts.

### Progress

- The chart counts each card once per session, using the day it was first answered.
- The streak is the number of days in a row with at least one answered card.

### Data safety

- Deleting a deck also deletes its cards, sessions and image files.
- Deleting a card removes its results, so totals can drop.
- Import keeps both decks or skips when a name already exists.
- Restore asks to merge or replace, and confirms before replacing.
- A damaged import file changes nothing.
- Large images are shrunk when added.

### File formats

- **ZIP:** a `deck.json` file plus an `images` folder. A full backup holds all decks.
- **CSV:** columns `front`, `back` and `accepted_answers`, with several answers separated by `|`. Images are not included.

## 5. Database

### Relationships

- One deck has many cards and many study sessions.
- One card has many accepted answers.
- One study session has many session cards.
- One card can appear in many session cards.

Turn on `PRAGMA foreign_keys = ON`, use `ON DELETE CASCADE` on every foreign key, and track the schema version with `PRAGMA user_version`. Store dates as ISO text and true or false values as 0 or 1.

### decks

| Column | Type | Notes |
| --- | --- | --- |
| id | INTEGER | Primary key |
| name | TEXT | Required |
| description | TEXT | Optional |
| is\_favorite | INTEGER | Default 0 |
| created\_at | TEXT | Required |
| updated\_at | TEXT | Required |
| last\_studied\_at | TEXT | Optional |

### cards

| Column | Type | Notes |
| --- | --- | --- |
| id | INTEGER | Primary key |
| deck\_id | INTEGER | References decks |
| front\_text | TEXT | Front needs text or an image |
| front\_image | TEXT | File path |
| back\_text | TEXT | Back needs text or an image |
| back\_image | TEXT | File path |
| is\_favorite | INTEGER | Default 0 |
| created\_at | TEXT | Required |
| updated\_at | TEXT | Required |

### accepted\_answers

| Column | Type | Notes |
| --- | --- | --- |
| id | INTEGER | Primary key |
| card\_id | INTEGER | References cards |
| answer | TEXT | Required |

### study\_sessions

| Column | Type | Notes |
| --- | --- | --- |
| id | INTEGER | Primary key |
| deck\_id | INTEGER | References decks |
| mode | TEXT | flashcard, choice or exact |
| dont\_know\_option | TEXT | repeat, list or review |
| strictness | TEXT | relaxed, strict or typo |
| shuffle | INTEGER | 0 or 1 |
| status | TEXT | active or finished |
| started\_at | TEXT | Required |
| finished\_at | TEXT | Empty until finished |

### session\_cards

| Column | Type | Notes |
| --- | --- | --- |
| id | INTEGER | Primary key |
| session\_id | INTEGER | References study\_sessions |
| card\_id | INTEGER | References cards |
| position | INTEGER | Order in the queue |
| first\_result | TEXT | know or dont\_know |
| latest\_result | TEXT | know or dont\_know |
| answered\_at | TEXT | Time of first answer |

### settings

| Column | Type | Notes |
| --- | --- | --- |
| key | TEXT | Primary key |
| value | TEXT | Appearance, theme, sound, speech speed, strictness |

## 6. Sprints

| Sprint | Build | Check on your phone |
| --- | --- | --- |
| 0 | Project rules, checks, GitHub Actions | All checks pass and the app opens |
| 1 | Theme, tabs and screens with sample data | Screens match the storyboard |
| 2 | Database, decks, cards and images | Data survives a restart |
| 3 | Flashcard mode, options, results and resume | All three missed-card options work |
| 4 | Multiple Choice and Exact Answer | Strictness levels behave as written |
| 5 | Search, sort, favorites, selection and Progress | Totals match your sessions |
| 6 | Import, export, backup and restore | A backup restores on a clean install |
| 7 | Speech, sounds, animations and themes | Works in airplane mode |
| 8 | Testing, fixes and installable APK | A fresh install works |

## 7. Rules for the coding agent

Copy these into `AGENTS.md`.

- Read this document before planning.
- Work on one sprint only. Show a plan and wait for approval before writing code.
- Android only and offline only.
- Ask before adding a library that is not listed here.
- Write tests for answer checking, study options, score, streak and import.
- Run type checking, lint and tests before saying a task is done.
- Say what was not tested.
- Never delete user data during a database update.

## 8. Starting prompt

> Read docs/BUILD.md and the screens in docs/screens. Plan Sprint 0 only. Don’t write code until I approve the plan. After building, run the checks and tell me how to test it.
