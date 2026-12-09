🎄 Advent of Code — My Solutions

Welcome to my Advent of Code repository!

This is where I'll be sharing my solutions for this year's challenges. I'll upload them whenever I find the time to solve them. Since the leaderboard is gone, there's no more racing against the clock — just coding, learning, and having fun!

🧠 No AI, just my brain!

All solutions are written by me, without using AI. The goal is to challenge myself, improve my problem-solving skills, and have fun along the way.

📺 Watch me solve them live!

Want to see how I approach the challenges? Join me on Twitch and watch me solve them live!

👉 https://www.twitch.tv/aperages

⚙️ Getting Started

All you need to do is clone the repository:

bash

git clone <repository-url>

cd <repository-folder>


Create a .env file in the root directory and add your Advent of Code session cookie:

env

SESSION=your_session_cookie_here


That's it! You're ready to go.

🧩 Running Solutions

To run a specific day's solution, use:

bash

npm run day options


The day is mandatory. Additional arguments are passed sequentially.

⭐ Day 1 Examples

Part One — Base Star

bash

npm run test 1 k 3 type max


Part Two — Gold Star

bash

npm run test 1 k 3 type min

Arguments

Argument	Description

k	Number of elements to consider

3	Value of k

type	Heap type

max	Max Heap

min	Min Heap

Happy coding, happy holidays, and may your stars shine bright! ⭐🎄
