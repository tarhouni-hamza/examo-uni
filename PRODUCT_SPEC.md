# Examo — Product specification

## Product promise

Turn a large, unstructured syllabus into a manageable revision routine with active recall, timed practice and transparent progress signals. Examo supports learning organization; it does not guarantee exam success or provide official university papers.

## Users

- Primary: Tunisian university students in engineering, medicine/health sciences and law.
- Secondary: study groups and tutors; institutional features are future scope.

## Principles

1. The next action should be obvious.
2. Students can start without uploading all their notes.
3. Workload must be realistic and editable.
4. Active recall is preferred over passive review.
5. Progress signals should explain their inputs and limitations.
6. No shame-based streaks, manipulative notifications or fabricated academic content.
7. Arabic-first UX, with French and English support and complete RTL behavior as a release requirement.

## MVP user journeys

### Account and onboarding

A student creates an account using name, email and password. The current first-run flow creates a profile and supports adding a subject with an optional exam date and weight. Major, university, semester, language preferences and available study time should be completed in the next onboarding increment.

### Daily dashboard

The dashboard shows account-owned subjects, due flashcards, study sessions, and subject mastery derived from tracked topic mastery. The focus list loads the signed-in user's saved `StudyTask` records and persists task completion to that user's plan; a new account sees an empty state until it creates study data.

### Study plan

The scheduling engine ranks topics using subject weight, difficulty and inverse mastery, then allocates study blocks within a daily minute budget. It caps individual blocks at 60 minutes. The initial API creates plan tasks from subject chapters/topics. The MVP still needs task edit, postpone, skip and completion actions, plus robust overload handling and rescheduling after missed days.

### Active recall

The database supports flashcards, question types, options, quiz attempts, answers, mistakes and per-user topic notes with debounced cloud autosave. Flashcard review scheduling supports Again/Hard/Good/Easy ratings through an authenticated endpoint. The UI currently flips cards and advances; connect rating controls and durable review history. The MCQ UI currently collects a local selection; implement server-side submission, correctness feedback and mistake creation.

### Mock exams and papers

A standalone timer is implemented. Full mock-exam assembly, attempt persistence, auto-submit on expiry, per-topic score reports, incorrect-only retakes and private past-paper storage remain to be completed. Users must upload their own papers; do not advertise bundled official papers.

### Progress

Current progress page reports mean topic mastery, recorded study minutes and average saved quiz scores. It deliberately avoids a single readiness score until coverage, timed mock performance and consistency data are reliable. Add trends and a topic heatmap as data volume grows.

### Groups

The schema includes groups, membership, activity and challenge targets. The current page lists existing memberships; create/join flows, invite-code entropy/rate limits, encouragement messages, challenge progress and privacy controls remain future work.

## Data model

Prisma schema includes: User, Profile, University, Subject, Chapter, Topic, StudyNote, Exam, StudyPlan, StudyTask, StudySession, Flashcard, Question, QuestionOption, QuizAttempt, QuizAnswer, MockExam, MockExamQuestion, PastPaper, UploadedResource, Mistake, StudyGroup, GroupMember, GroupActivity, Subscription and AuditLog, plus Auth.js Account, Session and VerificationToken.

Public identifiers use UUIDs for domain entities. Auth.js adapter entities use adapter-compatible identifiers. Common ownership, schedule and due-date lookups have indexes. Soft deletion is used for subjects and chapters.

## Readiness model — planned

Do not collapse readiness into a score until data supports it. A future transparent model may combine:
- syllabus coverage (topics with a nonzero reviewed status / all planned topics),
- recent question accuracy (with attempt count and time window),
- consistency (completed planned sessions / scheduled sessions),
- timed mock performance (weighted by recency and sufficient attempt volume).

Always show sample size, time window and component values. Mark readiness as insufficient data when thresholds are not met.

## AI safety

AI remains optional. Without an LLM key, manual question/card creation and import must work. Before enabling AI, obtain explicit consent, minimize text sent to providers, disclose the provider and processing, avoid sensitive data, label generated material as unverified, and require student review. Never market AI output as official answers.

## Roadmap

### P0 — before public beta
- Complete localized UI, locale routing and RTL visual/accessibility QA.
- Complete chapter/topic CRUD and plan-task editing/rescheduling.
- Persist focus sessions and quiz attempts; grade and review answers server-side.
- Finish mock exam flow and incorrect-answer retakes.
- Configure private object storage, upload validation, malware scanning and deletion lifecycle.
- Implement group create/join/invites and privacy-safe activity.
- Add email verification, password reset, rate limiting, account export/deletion and audit events.
- Add integration/e2e tests, monitoring, backups and legal review.

### P1 — after beta feedback
- Optional AI-generated study aids with consent.
- CSV/JSON import and structured question authoring.
- Topic heatmap, accuracy trends and transparent readiness indicators.
- Tutor workflows and group study challenges.

### Out of scope for MVP
Native mobile applications, payment processing, real-time video, full LMS features and institutional administration.
