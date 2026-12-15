# Bajrang Studio · Agent Office

A 3D office where Anki, John and Sam work as AI agents. Darshit's own copy of
[The Delegation](https://github.com/arturitu/the-delegation) by Arturo Paracuellos.

Live: https://darshitgoswami10000-droid.github.io/bajrang-studio/

## The team

| Agent | Job |
| --- | --- |
| **Anki** | Studio lead and personal assistant. Takes the brief, splits the work between John and Sam, checks what comes back. |
| **John** | Builds the Bajrang Tours & Travels booking website. |
| **Sam** | Builds the Bajrang Pulse LED music visualizer. |

Open **Manage Teams** in the app to edit these agents, add new ones, or start from
one of the built-in templates.

## What works without an API key

The office, the characters, walking, sitting, talking animations, the Team Editor
and the Kanban/log panels all run with no key. The agents cannot think, chat or
delegate until a Gemini API key is added: click the key icon in the header and
paste one from https://aistudio.google.com/app/apikey (free tier). The key is
saved in your browser's local storage and is never put in this repository.

## Run it locally

```bash
npm install
npm run dev     # http://localhost:3000/bajrang-studio/
```

Build a static copy with `npm run build` (output in `dist/`).

## Licence

- **Code:** MIT, same as the original project.
- **3D models and art (office, characters):** CC BY-NC 4.0, Copyright (c) 2026
  Arturo Paracuellos (unboring.net). Free for personal and educational use, not
  for commercial use.
