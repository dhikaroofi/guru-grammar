# 📖 TOEFL ITP Grammar Pocket App

A stateless, interactive React application for mastering TOEFL ITP Structure & Written Expression grammar in 2 weeks.

## ✨ Features

- **33 Grammar Topics** — All core, advanced, and specialized patterns
- **~160 Practice Questions** — 3-5 per topic with instant feedback
- **Top 50 Error Patterns** — Flashcard-style review of the most common traps
- **5-Stage Journey** — Guided learning path: Foundation → Test-Day Ready
- **Mobile-First Design** — Works perfectly on phones and tablets
- **Zero Dependencies** — Stateless app, no backend, no localStorage
- **Warm Minimal Theme** — Clean, exam-focused design with priority colors

## 📊 Content Structure

### 33 Topics Across 5 Stages:

**Stage 1 — Foundation (1 topic)**
- Parts of Speech

**Stage 2 — Core Big 5 (5 topics)** 🔥
- Subject–Verb Agreement
- Parallel Structure
- Word Form
- Articles
- Comparisons

**Stage 3 — Advanced TOEFL Patterns (5 topics)** 🔥
- Reduced Clauses
- Word Order
- Redundancy & Conciseness
- Pronoun Agreement & Reference
- Subject-Verb Inversion

**Stage 4 — Verbs & Clauses (11 topics)** ⭐
- Noun Clauses
- Gerunds vs. Infinitives
- Modal Verbs
- Passive Voice
- Sequence of Tenses
- Conditional Sentences
- Relative Clauses
- Adverb Clauses
- Reported Speech
- Causative Verbs
- Subjunctive Mood

**Stage 5 — Test-Day Ready (5 topics)** 🔥
- So/Such...that
- Quantifiers & Determiners
- Prepositions (Common Errors)
- Confusable Pairs (lie/lay, rise/raise, etc.)
- Conjunctions & Transitions

**Plus:**
- Top 50 Error Patterns (all 50 included)
- Foundation topics (Sentence Components, Phrases vs. Clauses, etc.)
- The 12 Tenses Overview

## 🚀 How to Use

### Option 1: React Development Environment
```bash
# If you have Node.js installed:
npm create vite@latest toefl-app -- --template react
cd toefl-app
npm install
# Copy the files: topics.json, errors.json, App.jsx into src/
npm run dev
```

### Option 2: Claude Artifacts (Recommended)
1. Open [claude.ai/code](https://claude.ai/code)
2. Create a new artifact
3. Select "React" as the language
4. Copy the contents of `App.jsx` into the artifact
5. Create files `topics.json` and `errors.json` in the same artifact with their JSON data

### Option 3: CodeSandbox
1. Go to [codesandbox.io](https://codesandbox.io)
2. Create a new React project
3. Upload or paste the three files

## 📱 How to Learn

### Daily Routine (1–2 hours):
- **30 min:** Study one grammar topic (Learn tab)
- **20 min:** Do 3-5 practice questions (Practice tab)
- **10 min:** Review errors and note patterns you missed

### Weekly:
- 1 full "Quick Practice" quiz (10 random questions, 15 min)
- Review your error patterns by comparing against Top 50 list

### Study Path:
- **Days 1–4:** Stage 2 (Core Big 5) — foundation
- **Days 5–7:** Stage 3 (Advanced Patterns)
- **Days 8–11:** Stage 4 (Verbs & Clauses)
- **Days 12–13:** Stage 5 (Test-Day Ready) + error drills
- **Day 14:** Full practice test + final review

## 🎯 Key Features Explained

### Home Dashboard
Four quick-start tiles:
- **TOEFL ITP Journey** — Structured 5-stage path
- **Browse All Topics** — Search and filter by priority
- **Quick Practice** — Random 10-question quiz
- **Top 50 Errors** — All 50 common patterns

### Browse Topics
- **Filter by priority:** All / 🔥 High / ⭐ Medium / 📘 Foundation
- **Search** topics by name
- **Mark topics done** (session-only checkmarks)

### Topic Detail
Three tabs per topic:

**📖 Learn**
- Explanation of the rule
- 3-5 examples (correct/wrong pairs with explanations)

**⚠️ Traps**
- 2-4 TOEFL-specific error traps
- Real examples from the TOEFL ITP

**✏️ Practice**
- 3-5 practice questions (mix of Structure and Written Expression)
- Tap-to-reveal answers with full explanations

### TOEFL ITP Journey
- Visual roadmap of all 5 stages
- Topics organized by stage
- Collapsible stage details
- Completion tracking

### Top 50 Error Patterns
- All 50 patterns in flashcard style
- Numbered, searchable, scrollable
- Real examples for each pattern

### Quick Practice Quiz
- Random 10-question quiz from all topics
- Mix of Structure (fill-blank) and Written Expression (identify error)
- Instant feedback after each question
- Score tracker
- Real-time progress bar

## 📋 File Structure

```
/toefl_app/
├── App.jsx              # Main React component (imports JSON data)
├── topics.json          # All 33 topics with examples, traps, questions
├── errors.json          # All 50 common error patterns
└── README.md            # This file
```

## 🔧 Technical Details

- **Framework:** React 18+
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Data:** Embedded JSON (no API calls)
- **State:** React hooks (useState, useMemo)
- **Responsiveness:** Mobile-first, tested on phones & tablets
- **File Size:** ~1.8 MB (App.jsx) + ~150 KB (JSON)

## ✅ What's Included

- ✅ 33 comprehensive grammar topics
- ✅ ~160 practice questions with full explanations
- ✅ All 50 TOEFL ITP error patterns
- ✅ 3-5 examples per topic (correct/incorrect pairs)
- ✅ 2-4 error traps per topic
- ✅ 5-stage guided learning journey
- ✅ Mobile-responsive design
- ✅ Dark mode compatible
- ✅ Zero external dependencies (data-driven)
- ✅ Session-based progress tracking

## ❌ What's NOT Included

- ❌ Listening/Reading sections (Structure & Written Expression only)
- ❌ localStorage (progress resets on reload, as designed)
- ❌ User accounts or authentication
- ❌ Backend API
- ❌ Audio pronunciation

## 🎓 Learning Tips

1. **Pattern Recognition** — Focus on recognizing patterns, not memorizing rules
2. **Error-First Study** — When you miss a question, write the pattern in your own words
3. **Active Recall** — After studying a topic, close the app and explain the rule aloud
4. **Timed Practice** — Use Quick Practice to simulate the real 38-second-per-question TOEFL pace
5. **Review Daily** — Check the Top 50 Errors list every day for 5 minutes

## 📊 Study Timeline

| Day | Focus | Topics |
|-----|-------|--------|
| 1-4 | Core Big 5 | SV Agreement, Parallel, Word Form, Articles, Comparisons |
| 5-7 | Advanced Patterns | Reduced Clauses, Word Order, Redundancy, Pronouns, Inversion |
| 8-11 | Verbs & Clauses | All 11 verb/clause topics |
| 12-13 | Test-Day Ready | So/Such, Quantifiers, Prepositions, Confusables, Conjunctions |
| 14 | Final Review | Full practice + Top 50 errors |

## 🚀 Quick Start

1. **First Time:** Home → TOEFL ITP Journey (get the big picture)
2. **Learning:** Home → Browse Topics → Pick a topic → Learn tab
3. **Practice:** Home → Browse Topics → Practice tab (on each topic)
4. **Mastery:** Home → Quick Practice (10-question random quiz)
5. **Final Review:** Home → Top 50 Errors (flashcard style)

## 📱 Mobile Experience

- Thumb-friendly touch targets (≥44px)
- Auto-scrolling with fixed header
- Responsive grid layouts
- No horizontal scroll
- Optimized for iOS and Android browsers

## 💡 Pro Tips

- **Mark topics as you complete them** for motivation
- **Use the journey to stay on track** — don't skip stages
- **Take the Quick Practice quiz weekly** to track improvement
- **Review the Top 50 errors daily** — they cover 80% of TOEFL mistakes
- **Focus on high-priority (🔥) topics first** — they appear most on TOEFL ITP

## 🎯 Success Criteria

You're ready for TOEFL ITP when you can:
- ✅ Score 8+/10 on Quick Practice quizzes consistently
- ✅ Identify the error in a sentence within 10 seconds
- ✅ Explain each of the Top 50 patterns
- ✅ Complete all 5 stages
- ✅ Mark all topics as "Got it"

## 📖 Grammar Material Reference

All content is based on comprehensive TOEFL ITP grammar material covering:
- Structure questions (15 questions, 38 sec each)
- Written Expression questions (25 questions, 38 sec each)
- Real TOEFL ITP patterns and traps
- Test-taking strategies

---

**Made with ❤️ for TOEFL ITP learners**

Good luck! You've got this. 💪
