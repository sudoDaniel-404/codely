<div align="center">

<img src="assets/mascot/black/cheer.png" width="170" alt="Codely mascot">

# 🚀 Codely

### Learn to Code by Playing 🎮

<img src="assets/icons/js.png" width="44" alt="JavaScript"> <img src="assets/icons/python.png" width="44" alt="Python"> <img src="assets/icons/csharp.png" width="44" alt="C#"> <img src="assets/icons/java.png" width="44" alt="Java"> <img src="assets/icons/rust.png" width="44" alt="Rust"> <img src="assets/icons/linux.png" width="44" alt="Linux">

<h3><a href="https://sudodaniel-404.github.io/codely/">🌍 Play Codely online</a></h3>

</div>

**Codely** is a Duolingo-style game that teaches programming step by step. Instead of reading dry theory, you answer questions, complete code and unlock new levels.

## ✨ Features

- 📚 Six courses, 60 lessons and 300 questions
- 🧩 Three exercise types: multiple choice, fill in the blank and reorder the code
- 🗺️ A level path where each lesson unlocks the next one
- ❤️ Five hearts per lesson; wrong answers come back until you get them right
- ⭐ XP and 🔥 daily streaks
- 🌍 Interface in 14 languages, with right-to-left support
- 🧒 Custom mascot with black and yellow outfits
- 🔊 Sound effects and background music
- 💾 Progress is saved automatically in your browser
- 📱 Works on mobile and desktop, nothing to install

## 🌍 Languages

Codely starts in **English**. To switch, open **⚙️ Settings → Language** and pick a flag. Your choice is remembered.

<p align="center">
<img src="assets/flags/en.png" width="72" alt="en"> <img src="assets/flags/de.png" width="72" alt="de"> <img src="assets/flags/fr.png" width="72" alt="fr"> <img src="assets/flags/es.png" width="72" alt="es"> <img src="assets/flags/it.png" width="72" alt="it"> <img src="assets/flags/zh.png" width="72" alt="zh"> <img src="assets/flags/ja.png" width="72" alt="ja"> <img src="assets/flags/ko.png" width="72" alt="ko"> <img src="assets/flags/ru.png" width="72" alt="ru"> <img src="assets/flags/tr.png" width="72" alt="tr"> <img src="assets/flags/ar.png" width="72" alt="ar"> <img src="assets/flags/fa.png" width="72" alt="fa"> <img src="assets/flags/pt.png" width="72" alt="pt"> <img src="assets/flags/hi.png" width="72" alt="hi">
</p>

| Language | Interface | Lessons |
|---|---|---|
| English, Persian (فارسی) | ✅ | ✅ |
| German, French, Spanish, Italian, Chinese, Japanese, Korean, Russian, Turkish, Arabic, Portuguese, Hindi | ✅ | English for now |

## 📚 Courses

| Course | Unit 1: Basics | Unit 2: Next steps |
|---|---|---|
| **JavaScript** | First code, Variables, Text and numbers, Conditions, Loops | Arrays, Functions, Objects, Working with text, map and filter |
| **Python** | First code, Variables, Text and numbers, Conditions, Loops | Lists, Functions, Dictionaries, Working with text, Loop control |
| **C#** | First code, Variables, Data types, Conditions, Loops | Arrays, Methods, Lists, Working with text, Classes |
| **Java** | First code, Variables, Data types, Conditions, Loops | Arrays, Methods, Working with text, ArrayList, Classes |
| **Rust** | First code, Variables, Data types, Conditions, Loops | Functions, Ownership, Vectors, Structs, match and Option |
| **Linux** | Getting around, Files and folders, Reading and searching, Permissions, Processes | Working with text, Environment variables, Networking, Installing programs, Archives and ownership |

## 🛠️ Tech stack

Plain HTML, CSS and JavaScript, with no framework and no build step. Sounds are generated with the Web Audio API and progress is stored in `localStorage`.

## 🚀 Run locally

Clone the repository and open `index.html` in your browser:

```bash
git clone https://github.com/sudoDaniel-404/codely.git
cd codely
```

> The Vazirmatn font is loaded from Google Fonts. Offline, a system font is used instead.

## 📂 Project structure

```text
codely/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js             # game logic and screens
│   ├── sound.js           # sound effects and music
│   ├── courses/           # core.js + one file per course (English)
│   └── i18n/
│       ├── ui.js          # interface text in 14 languages
│       └── lessons-fa.js  # Persian lesson translation
├── assets/
│   ├── mascot/            # black and yellow outfits
│   ├── flags/             # language buttons
│   ├── icons/
│   ├── bg.jpg
│   └── bg-portrait.jpg
└── README.md
```

## ➕ Add a lesson

Add a lesson with a unique `id` to the `lessons` array of a course file, for example `js/courses/python.js`:

```js
{
  id: 'py-tuples', title: 'Tuples', icon: 'books',
  intro: 'A tuple cannot change after it is created.',
  questions: [
    choice('What is the output?', 't = (1, 2)\nprint(t[0])',
      ['1', '2', '0'], 0, 'Indexes start at 0.'),
    fill('Print the length of the tuple.', 'print(___((1, 2)))',
      ['len', 'size', 'count'], 0, 'len gives the length.'),
    order('Create a tuple and print it.',
      ['t = (1, 2)', 'print(t)'], 'Create first, then print.'),
  ],
},
```

- In `choice` and `fill`, the number after the options is the index of the correct one (starting at 0). Options are shuffled during the game.
- In `order`, write the lines in the correct order.
- `icon` is the name of an image in `assets/icons` (without `.png`).

## 🈯 Translate

- **Lesson text:** the English sentence is the key. Add the Persian version to `js/i18n/lessons-fa.js`. An answer option made of words (not code) needs an entry there, otherwise it is displayed as code.
- **Lessons in another language:** create `js/i18n/lessons-de.js` (for German) containing `LESSON_TEXT.de = { "English text": "German text" };` and load it in `index.html` after `lessons-fa.js`. Missing sentences fall back to English.
- **New interface language:** add an entry to `LANGS` in `js/i18n/ui.js` and a flag image at `assets/flags/<code>.png`.

## 🎯 Goal

Codely aims to turn learning to program from something complicated and tiring into a fun experience.

## 🤝 Contributing

Suggestions, bug reports and contributions are welcome.

1. Fork the project.
2. Make your changes.
3. Open a Pull Request.

## 📜 License

This project was developed for educational and learning purposes.

---

<div align="center">

**Code. Play. Learn. Repeat.** ❤️

**Made with ❤️ by sudoDaniel-404**

</div>
