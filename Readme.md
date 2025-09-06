## 🎮 Simon Says Game

A modern, responsive version of the classic **Simon Game**, recreated using **HTML, CSS, and JavaScript**.  
Designed with **Microsoft logo colors**, custom sounds, and optimized for both **desktop & mobile devices**. 



## 🚀 Features

- ✅ Microsoft-inspired button colors  
- ✅ Responsive design for mobile & desktop  
- ✅ Start game with keyboard (PC) or touch (mobile) 
- ✅ Sound effects for:
  - Game start
  - Button press
  - Game over  
- ✅ Sidebar with How to Play instructions  
- ✅ Game Over screen shows score 
- ✅ Smooth animations & shadows for UI 



## 🕹️ How to Play

Press any key to start the game.

Watch the sequence of flashing colors.

Click the buttons in the same order.

Each round adds one more step to the sequence.

If you click the wrong button → ❌ Game Over + your score is shown.



## 📂 Project Structure

📦 simon-game
 ┣ 📂 ringtone
 ┃ ┣ 🎵 gameStart.mp3
 ┃ ┣ 🎵 btnPress.mp3
 ┃ ┗ 🎵 gameOver.mp3
 ┣ 📂 css
 ┃ ┗ 🎨 style.css
 ┣ 📂 js
 ┃ ┗ 🎮 script.js
 ┣ 📂 images
 ┃ ┗ 📷 background.jpg   (Microsoft wallpaper)
 ┃ ┗ 📷 flowchart.jpg   
 ┣ 📄 index.html
 ┗ 📄 README.md



## 📝 Functions Explanation

flashup(btn) → Animates the button briefly when clicked/flashed.

levelUp() → Adds new color to sequence, updates level, resets user sequence.

userPress() → Runs when user clicks a button, records choice, calls check.

seqCheck(idx) → Checks if user sequence matches game sequence.

reset() → Resets game state after Game Over.

playRingtone(fileName) → Plays sound for start, click, or game over.

Event Listeners → Handle keypress to start, button clicks, and sidebar toggle.



## 🔄 Game Flow

(Flowchart of game logic: Start → LevelUp → UserPress → SeqCheck → NextLevel/GameOver)

![Simon Game Flowchart](/image/image.png)



## 🎨 Tech Stack

HTML → Structure

CSS → Styling, Shadows, Animations

JavaScript → Game Logic, Event Handling

Audio  → Sound effects



## 📌 Future Enhancements

⏳ Add difficulty modes (Easy / Medium / Hard)

🏆 Save highest score in LocalStorage

📱 Improve mobile touch UI

🌍 Online version with leaderboard

🎵 Add different sounds for each color button.  

🌙 Add a Dark Mode toggle.  



## ✨ Credits

Developed by the hvr

Project by the hvr | Inspired by Apna College course.

Inspired by the classic Simon Game



## 📜 License

This project is licensed under the MIT License.
You are free to use, modify, and share this code, but please give credit to ✨Harshvardhan Raj (the hvr).