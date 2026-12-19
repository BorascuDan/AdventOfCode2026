

# 🎄 Advent of Code — The Repository

> *25 days. Countless puzzles. One brain. Zero AI.*

Welcome to my little corner of **Advent of Code**.

A collection of solutions, experiments, and late-night debugging sessions. I'll be uploading my solutions whenever I find the time to crack each challenge.

No leaderboard. No race against time. No pressure.

Just puzzles, code, problem-solving, and the satisfaction of finding the answer.

---

## 🧠 The Rules of the Game

**No AI. Just my brain.**

Every solution in this repository is written by me, from scratch.

The point isn't to be the fastest or write the fanciest code. It's about:

- Challenging myself with unfamiliar problems.
- Improving my problem-solving skills.
- Exploring different approaches and algorithms.
- Learning something new every day.

Mistakes are part of the process. So are questionable variable names.

---

## 📺 Watch the Chaos Live

Want to see how the solutions come to life?

Join me on Twitch for live coding sessions, debugging adventures, and the occasional existential crisis over a puzzle.

**[🔴 Watch live on Twitch](https://www.twitch.tv/aperages)**

---

## ⚙️ Getting Started

Clone the repository:

```bash
git clone <repository-url>
cd <repository-folder>
```

Create a `.env` file in the root directory:

```env
SESSION=your_session_cookie_here
```

Your Advent of Code session cookie is required to retrieve your puzzle inputs.

And that's it. You're ready to enter the maze.

---

## 🧩 Running Solutions

Execute a specific day's solution using:

```bash
npm run day <day> -- <options>
```

The day is mandatory. Additional arguments are passed sequentially to the solution.

The `--` separator distinguishes npm arguments from the arguments passed to your script.

---

## ⭐ Solutions & Commands

### 🎁 Day 01 — The Beginning

**Part One · ⭐**

```bash
npm run test 1 -- k 3 type max
```

**Part Two · ⭐⭐**

```bash
npm run test 1 -- k 3 type min
```

**Arguments**

| Argument | Description |
|:---|:---|
| `k` | Number of elements to consider |
| `3` | Value of k |
| `type` | Heap type |
| `max` | Max Heap |
| `min` | Min Heap |

### 🤖 Day 02 — The Robot

**Part One · ⭐**

**Part Two · ⭐⭐**

```bash
npm run test 2 -- type o|r
```

**Arguments**

| Argument | Description |
|:---|:---|
| `type` | Robot behavior |
| `o` | follow instruction in order |
| `r` | rearange instructions |

### 🎄 Day 03 — The Tree map

**Part One · ⭐**

**Part Two · ⭐⭐**

```bash
npm run test 3
```

---

## 🎄 Final Transmission

No speedruns.  
No AI-generated solutions.  
No leaderboard pressure.

Just me, my editor, a few algorithms, and 25 little Christmas mysteries.

**Happy coding, happy holidays, and may your stars shine bright.** ⭐
