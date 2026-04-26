# TOEFL ITP Grammar Pocket App — Development Plan

> **Goal:** Build a stateless, interactive, single-file React artifact that turns the grammar material into a pocket-sized learning companion focused on TOEFL ITP Structure & Written Expression.

---

## 1. CORE PRINCIPLES

| Principle | What it means |
|-----------|---------------|
| **Stateless** | All grammar data embedded in the file. No backend, no API calls, no localStorage. Progress lives in React state only (resets on reload — that's fine). |
| **Pocket-sized** | Mobile-first design. Thumb-friendly. Quick to open, quick to learn one thing. |
| **Material-first** | Content > UI gimmicks. The grammar must be readable and complete. |
| **TOEFL-focused** | Priority markers (🔥 ⭐ 📘) everywhere. Journey mode prioritizes ITP-relevant topics. |
| **Interactive** | Tap to reveal, instant feedback, mini-quizzes — not just a static doc. |

---

## 2. APP STRUCTURE — 4 MAIN SCREENS

```
┌─────────────────────────────────────────────────┐
│  HOME (Dashboard)                               │
│  ├─ TOEFL ITP Journey (featured CTA)           │
│  ├─ Browse All Topics                          │
│  ├─ Quick Practice                             │
│  └─ Error Patterns Bank                        │
└─────────────────────────────────────────────────┘
         │              │              │
         ▼              ▼              ▼
   ┌─────────┐   ┌──────────┐   ┌──────────┐
   │ JOURNEY │   │  TOPIC   │   │ PRACTICE │
   │  (path) │   │  DETAIL  │   │   QUIZ   │
   └─────────┘   └──────────┘   └──────────┘
```

### Screen 1: **HOME / Dashboard**
- App title + subtitle
- 4 entry tiles:
  1. 🎯 **TOEFL ITP Journey** — "Start the structured path"
  2. 📚 **Browse Topics** — "All grammar, organized"
  3. ⚡ **Quick Practice** — "Random TOEFL-style questions"
  4. 🚨 **Error Patterns** — "Top 50 traps to memorize"
- Small "How to learn faster" tip card at the bottom

### Screen 2: **TOEFL ITP Journey** (the killer feature)
- Visual roadmap of stages (vertical timeline on mobile)
- 5 stages (see Section 4 below)
- Each stage shows:
  - Stage name + 🔥/⭐ priority
  - List of topics inside it
  - "Start" button → opens topic-by-topic walkthrough
- A "Strategy Hub" stage with TOEFL test-taking tips

### Screen 3: **Topic Detail**
Each grammar topic gets a single page with:
- **Header:** title + priority badge + category tag
- **Tab 1: Learn** — explanation, examples (correct/incorrect pairs), tips
- **Tab 2: Traps** — common TOEFL ITP errors for this topic
- **Tab 3: Practice** — 3–5 questions with tap-to-reveal answers

### Screen 4: **Practice Quiz**
- Random or filtered (by topic, by priority)
- One question at a time
- Two formats: Structure (fill blank) + Written Expression (find error)
- Immediate feedback: ✅ correct or ❌ + explanation
- Score tracker for the session

---

## 3. COMPLETE TOPIC LIST (from material)

### 🔥 HIGH PRIORITY — TOEFL ITP CORE (10 topics)
1. Subject–Verb Agreement
2. Parallel Structure
3. Word Form
4. Word Order
5. Articles
6. Comparisons
7. Reduced Clauses
8. Redundancy & Conciseness
9. Pronoun Agreement & Reference
10. Subject-Verb Inversion

### ⭐ MEDIUM PRIORITY (11 topics)
11. Sequence of Tenses
12. Modal Verbs
13. Passive Voice
14. Causative Verbs
15. Gerunds vs. Infinitives
16. Noun Clauses
17. Adjective (Relative) Clauses
18. Adverb Clauses
19. Conditional Sentences
20. Reported Speech
21. Inversion After Negatives

### 📘 FOUNDATION (5 topics)
22. Parts of Speech
23. Sentence Components
24. Phrases vs. Clauses
25. The 12 Tenses Overview
26. Subjunctive Mood

### 🔥 SPECIAL PATTERNS (4 topics)
27. So/Such…that
28. Quantifiers & Determiners
29. Prepositions (Common Errors)
30. Conjunctions & Transitions

### 🔥 ERROR BANKS (3 topics)
31. Top 50 Error Patterns
32. Confusable Pairs
33. Idiomatic Prepositions

**Total: 33 topics**

---

## 4. TOEFL ITP JOURNEY — 5 STAGES

A guided path that orders topics from foundational → test-day ready.

### Stage 1: 🟢 **Foundation** (3 topics, ~1 day)
- Parts of Speech
- Sentence Components
- Phrases vs. Clauses
> *Goal: be able to label any word/phrase/clause in a sentence.*

### Stage 2: 🟡 **Core Big 5** (5 topics, ~3–4 days) 🔥
- Subject–Verb Agreement
- Parallel Structure
- Word Form
- Articles
- Comparisons
> *Goal: master the 5 patterns that appear MOST on TOEFL ITP.*

### Stage 3: 🟠 **Advanced TOEFL Patterns** (5 topics, ~3 days) 🔥
- Reduced Clauses
- Word Order
- Redundancy
- Pronoun Reference
- Inversion
> *Goal: lock in the next tier of frequent error types.*

### Stage 4: 🔵 **Verbs & Clauses** (8 topics, ~4 days) ⭐
- Sequence of Tenses
- Modal Verbs
- Passive Voice
- Gerunds vs. Infinitives
- Noun Clauses
- Adjective Clauses
- Adverb Clauses
- Conditionals
> *Goal: handle complex sentence structures.*

### Stage 5: 🔴 **Test-Day Ready** (4 topics + drills, ~2 days)
- Top 50 Error Patterns
- Confusable Pairs
- Idiomatic Prepositions
- Strategy Hub (timing, pacing, scanning order)
- Final mixed-practice quiz
> *Goal: drill speed and pattern recognition.*

**Total journey: ~13–14 days of focused study.**

---

## 5. DATA MODEL (embedded in app)

```javascript
// Single source of truth — array of topic objects
const TOPICS = [
  {
    id: 'sva',
    title: 'Subject–Verb Agreement',
    priority: 'high',          // 'high' | 'medium' | 'foundation'
    category: 'core',          // 'core' | 'verbs' | 'clauses' | 'special' | 'errors'
    stage: 2,                  // 1–5 for journey
    summary: 'The most-tested TOEFL ITP topic...',
    explanation: '...',        // markdown-ish text
    examples: [
      { wrong: '...', right: '...', note: '...' }
    ],
    traps: [
      { name: 'Words between S and V', detail: '...', example: '...' }
    ],
    questions: [
      {
        type: 'structure',     // 'structure' | 'written-expression'
        prompt: '...',
        options: ['A', 'B', 'C', 'D'],     // for structure
        underlined: [1, 3, 5, 7],          // for WE — word indices
        words: ['The', 'box', 'of', ...],  // for WE
        answer: 2,
        explanation: '...'
      }
    ]
  },
  // ... 32 more
];

const STAGES = [
  { id: 1, name: 'Foundation', color: 'green', topicIds: ['pos', 'components', 'phrases'] },
  // ... 4 more
];

const TOP_50_ERRORS = [
  { num: 1, pattern: 'S-V agreement: prep phrases hide subject', example: '...' },
  // ...
];
```

---

## 6. UI / DESIGN SPEC

### Visual style
- **Theme:** Clean, minimal, exam-focused. Slight warmth (not cold/sterile).
- **Palette:**
  - Background: very light gray (`bg-stone-50`)
  - Cards: white with subtle shadow
  - Priority colors:
    - 🔥 High → red/orange accent (`bg-red-50`, `text-red-700`)
    - ⭐ Medium → amber accent
    - 📘 Foundation → blue accent
- **Typography:** sans-serif body, slightly larger for mobile readability
- **Icons:** lucide-react (BookOpen, Target, Zap, AlertTriangle, ChevronRight, Check, X)

### Mobile-first layout
- Max-width container (`max-w-2xl`) centered
- Generous padding
- Tap targets ≥ 44px
- Sticky bottom nav OR a back button — keep it simple

### Key UI components
1. **TopicCard** — title, priority badge, summary, tap to open
2. **JourneyStage** — collapsible stage with topic list inside
3. **ExampleBlock** — side-by-side ❌ wrong / ✅ right with explanation
4. **TrapCard** — yellow-tinted warning box
5. **QuestionCard** — interactive question with options + reveal
6. **ProgressDot** — small indicator on journey path

---

## 7. INTERACTIVE FEATURES

### Must-have
- [x] Tap topic → see full content
- [x] Tap-to-reveal answer on practice questions
- [x] Filter topics by priority (All / 🔥 / ⭐ / 📘)
- [x] Search topics by name
- [x] Mark topic as "got it" (session-only checkmark)
- [x] Quick Practice mode: random questions with score
- [x] Journey progress: mark stages complete (session-only)
- [x] Tabs inside topic detail (Learn / Traps / Practice)

### Nice-to-have (if space allows)
- [ ] "Daily 5" — 5 random questions on app open
- [ ] Difficulty filter on Quick Practice
- [ ] Stats card: "You got X/Y in this session"

### Explicitly NOT included
- ❌ Localstorage / persistence (per stateless requirement)
- ❌ User accounts
- ❌ Audio / pronunciation
- ❌ Reading / Listening sections (out of scope)
- ❌ Speaking (TOEFL ITP doesn't have it anyway)
- ❌ External fetch / API calls

---

## 8. CONTENT VOLUME ESTIMATE

| Element | Count | Notes |
|---------|-------|-------|
| Topics | 33 | from Parts B–G of material |
| Stages | 5 | journey grouping |
| Examples (correct/wrong pairs) | ~150 | ~4–5 per topic |
| Practice questions | ~100 | ~3 per topic + extras for Quick Practice |
| Top 50 errors | 50 | dedicated screen |
| Confusable pairs | ~20 | dedicated screen |

**Estimated file size:** 80–120 KB single .jsx — well within React artifact limits.

---

## 9. BUILD ORDER (recommended sequence)

I'll build in this order so each step is testable:

**Phase 1 — Skeleton** (foundation)
1. Set up React component, navigation state, basic routing between 4 screens
2. Define TOPICS, STAGES, TOP_50_ERRORS data structures (with 2–3 sample topics)

**Phase 2 — Content embedding**
3. Fill in all 33 topics with explanations from the material
4. Add examples per topic
5. Add traps per topic
6. Add 3 practice questions per topic

**Phase 3 — Screens**
7. Home dashboard
8. Browse Topics screen with filters
9. Topic Detail screen (tabs)
10. Journey screen (5 stages, expandable)
11. Quick Practice quiz logic
12. Error Patterns Bank screen

**Phase 4 — Polish**
13. Mobile layout pass
14. Priority badges + color coding
15. Empty states / smooth transitions
16. Final review of all content

---

## 10. SUCCESS CRITERIA

The app is "done" when:

1. ✅ Every topic in the material is in the app
2. ✅ Priority markers (🔥 ⭐ 📘) visible everywhere
3. ✅ TOEFL ITP Journey gives a clear day-by-day path
4. ✅ At least 3 practice questions per topic with explanations
5. ✅ Works on mobile (≤ 400px width) without horizontal scroll
6. ✅ Single .jsx file, no external data, no localStorage
7. ✅ Quick Practice generates random questions and scores them
8. ✅ Top 50 Errors screen acts as a flashcard-style review
9. ✅ Total study path is realistic (~2 weeks)

---

## 11. OPEN QUESTIONS FOR YOU (before I build)

1. **Color theme preference?** Default suggestion: warm minimal (cream/stone bg + subtle accent colors). Or do you want something specific (dark mode, single brand color, etc.)?
2. **Practice question count per topic?** I suggest **3 per topic** (~100 total) for good coverage without bloat. OK?
3. **Language for explanations?** English only, or bilingual (English + Indonesian) since you mentioned TOEFL ITP prep?
4. **Build all at once or in phases?** I can build the full app in one shot, or I can do Phase 1+2 first (skeleton + content) and let you review before adding interactivity.

---

**Ready to build when you give the green light.**
