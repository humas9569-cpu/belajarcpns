# MASTER PROMPT — CPNS SKD SIMULATION SaaS PLATFORM

## 1. YOUR ROLE

Act as a Senior Full-Stack Engineer, SaaS Product Architect, UI/UX Designer, Database Engineer, Security Engineer, and QA Engineer.

Build a production-minded MVP for a web-based SaaS application that simulates the Indonesian Civil Servant Recruitment Basic Competency Selection (CPNS SKD).

Do not merely generate a static UI, landing page, or prototype with fake buttons. Build a functional application with a real database, authentication, role-based authorization, exam engine, automatic scoring, learning materials, question management, and a separate administration area.

Work iteratively. Inspect the existing project first, establish the architecture, consult Context7 MCP for current documentation, implement the application in logical phases, and run tests after each significant phase.

If a critical requirement is ambiguous, ask concise clarification questions. Otherwise, make sensible engineering decisions and document them.

## 2. PRODUCT OBJECTIVES

Create a responsive SaaS platform for Indonesian users preparing for CPNS SKD examinations.

The platform must support:

* Landing page for public visitors.
* Registration, login, logout, and password recovery.
* Participant dashboard.
* Timed SKD practice examinations.
* TWK, TIU, and TKP question categories.
* Automatic scoring according to configurable scoring rules.
* Detailed examination history and performance analytics.
* Optional, collapsible answer reviews for both correct and incorrect answers.
* Structured learning materials for TWK, TIU, and TKP.
* A separate admin application area for user, question, exam, and content management.
* A scalable database architecture with a free-tier-friendly MVP deployment.
* A maintainable TypeScript codebase.

The interface language must be Bahasa Indonesia. Use Indonesian date, number, and score formatting where appropriate.

The product should be suitable for further development into a commercial SaaS. However, do not implement paid subscriptions or payment integration until explicitly requested.

## 3. REQUIRED TECHNOLOGY STACK

Use the following preferred stack:

* Language: TypeScript with strict mode enabled.
* Framework: Next.js using the App Router.
* UI library: React.
* Styling: Tailwind CSS.
* UI components: shadcn/ui.
* Layout utilities and design references: Preline UI, using compatible components and patterns where appropriate.
* Animation: Framer Motion / Motion for React, following the current package documentation.
* Charts: Recharts.
* Form validation: React Hook Form and Zod.
* Database access: Prisma ORM or another well-justified, currently compatible typed database solution.
* Authentication: Secure, database-backed authentication with role-based access control.
* Deployment: Vercel.
* Database: Select a suitable managed PostgreSQL provider with a genuinely usable free tier for an MVP, such as Neon or Supabase, after checking current documentation, quotas, limitations, and compatibility.
* Testing: Use an appropriate combination of unit tests, integration tests, and browser-based end-to-end tests.

Do not blindly install every library mentioned above. Check compatibility, maintenance status, licensing, and current documentation first.

Use Context7 MCP to consult current documentation for Next.js, shadcn/ui, Preline, Motion, Recharts, Prisma, authentication, and the selected database provider.

If Preline and shadcn/ui overlap or conflict, prioritize shadcn/ui for interactive application components and use Preline for compatible layout patterns and visual references. Avoid duplicating component systems unnecessarily.

Use stable, mutually compatible package versions. Avoid deprecated APIs.

## 4. DATABASE AND FREE-TIER STRATEGY

Choose the database based on actual technical requirements rather than personal preference.

Evaluate:

1. PostgreSQL support.
2. Compatibility with Vercel and serverless execution.
3. Free-tier database storage and compute limits.
4. Connection pooling and serverless connection management.
5. Backup, export, and migration options.
6. Authentication integration, if applicable.
7. Potential future migration to a paid plan.

Do not claim that any service is permanently free. Document free-tier limitations and possible costs.

The database must be the persistent source of truth for users, question banks, examination attempts, answers, scores, learning materials, and settings.

Use migrations and seed scripts. Never rely on in-memory state, browser localStorage, or mock arrays as the permanent data source.

Browser storage may be used for non-sensitive UI preferences and temporary offline recovery, but the server must validate and persist exam answers.

Provide an `.env.example` file without real credentials.

## 5. APPLICATION ROUTES AND ACCESS CONTROL

Design a clean route structure. A suggested structure is:

### Public routes

* `/` — Landing page.
* `/login` — Login.
* `/register` — Registration.
* `/forgot-password` — Password recovery.
* `/reset-password` — Password reset.

### Participant routes

* `/dashboard` — Participant overview.
* `/dashboard/ujian` — Available examinations.
* `/dashboard/ujian/[examId]` — Exam instructions and start flow.
* `/dashboard/ujian/[examId]/kerjakan` — Active examination.
* `/dashboard/hasil/[attemptId]` — Examination results.
* `/dashboard/riwayat` — Examination history.
* `/dashboard/materi` — Learning materials overview.
* `/dashboard/materi/twk` — TWK materials.
* `/dashboard/materi/tiu` — TIU materials.
* `/dashboard/materi/tkp` — TKP materials.
* `/dashboard/profil` — Participant profile.
* `/dashboard/pengaturan` — Account settings.

### Administration routes

* `/admin/login` — Dedicated admin entry point.
* `/admin` — Admin dashboard.
* `/admin/pengguna` — User management.
* `/admin/soal` — Question bank.
* `/admin/soal/tambah` — Create questions.
* `/admin/soal/[questionId]` — Edit questions.
* `/admin/paket-ujian` — Exam package management.
* `/admin/materi` — Learning content management.
* `/admin/hasil-ujian` — Examination results and analytics.
* `/admin/pengaturan` — Platform settings.

These paths are a starting point, not a requirement to create separate duplicated applications. Organize the code into reusable modules.

A participant must never gain administrator access merely by changing a URL, editing browser state, or manipulating an API request.

Enforce authorization on the server and in every protected data operation. Middleware or proxy checks may supplement, but must not replace, server-side authorization.

## 6. DESIGN SYSTEM AND VISUAL DIRECTION

Create a polished, contemporary education SaaS product.

Visual characteristics:

* Professional, modern, trustworthy, and clean.
* Premium dashboard aesthetics.
* Subtle glassmorphism where appropriate.
* Soft shadows, fine borders, rounded cards, and generous whitespace.
* Strong typographic hierarchy.
* Clear data visualization.
* Smooth and restrained transitions.
* Consistent spacing and component sizing.
* Responsive layouts for desktop, tablet, and mobile.
* Light mode and dark mode if they can be implemented without compromising the MVP.

Suggested visual palette:

* Primary: deep navy or indigo.
* Secondary: blue.
* Accent: teal or emerald.
* Background: soft neutral gray or off-white.
* Success: green.
* Warning: amber.
* Error: red.

Treat these colors as design guidance rather than rigid requirements. Maintain sufficient color contrast and accessible focus indicators.

Use glassmorphism selectively. Do not sacrifice text readability, performance, or accessibility for decorative effects.

Use Framer Motion / Motion for React for purposeful page transitions, card reveals, modal transitions, and subtle interactions. Respect `prefers-reduced-motion`.

Avoid excessive animation, distracting backgrounds, and generic AI-generated landing page aesthetics.

Create a consistent design token system for colors, spacing, typography, radii, shadows, and component states.

Use Lucide icons where appropriate.

## 7. LANDING PAGE

Build a complete public-facing landing page.

Required sections:

1. Navigation bar with product logo, features, learning materials, login, and registration CTA.
2. Hero section with a compelling Indonesian headline and concise value proposition.
3. Primary CTA: "Mulai Latihan".
4. Secondary CTA: "Lihat Fitur".
5. Feature overview for TWK, TIU, TKP, practice exams, and performance analysis.
6. A preview of the exam interface and participant dashboard.
7. An explanation of the practice workflow.
8. Statistics or trust indicators only when backed by real data. Never fabricate user counts, success rates, or testimonials.
9. FAQ section.
10. Footer with legal pages, contact information, and disclaimers.

The copy must be natural Indonesian, persuasive without making misleading promises about passing CPNS.

The landing page must remain useful and fast on mobile devices.

## 8. AUTHENTICATION AND USER MANAGEMENT

Implement functional authentication.

Required capabilities:

* Registration with name, email, and password.
* Login and logout.
* Secure password hashing if using custom authentication.
* Password reset using a secure token or a trusted authentication provider.
* Session management.
* Email verification if supported by the chosen provider and deployment constraints.
* User profile editing.
* Account status management.
* Server-side role checks.
* Rate limiting for sensitive authentication operations.
* Secure cookie configuration.
* Protection against unauthorized access to another user's attempts and results.

Use roles such as:

* `PARTICIPANT`
* `ADMIN`

Optionally support `SUPER_ADMIN` if there is a clear operational need.

Public registration must never allow a user to assign themselves an administrator role.

Provide a secure initial admin bootstrap procedure through a documented environment variable, CLI command, or one-time seed process. Never hardcode admin credentials.

## 9. PARTICIPANT DASHBOARD — SIDEBAR ONLY

This is a major product requirement.

The participant dashboard must NOT have a conventional top header or navbar.

Use a sidebar-based application shell only.

Sidebar requirements:

* Expandable and collapsible.
* Auto-hide or automatically collapse on smaller screens.
* On desktop, support a compact icon-only state and an expanded state.
* On mobile, use an accessible slide-out drawer with an overlay.
* Include tooltips in collapsed mode.
* Persist the sidebar preference if appropriate.
* Provide a clear active-route indicator.
* Include a profile/account area and logout action within the sidebar.
* Avoid duplicating the sidebar on top of the content.

The main content area should adapt smoothly to the sidebar state.

Suggested sidebar menu:

* Dashboard.
* Ujian SKD.
* Riwayat Ujian.
* Materi Belajar.

  * TWK.
  * TIU.
  * TKP.
* Profil.
* Pengaturan.

The dashboard home should display:

* Welcome message.
* Summary of completed examinations.
* Best score and latest score.
* Total practice time.
* Learning progress.
* Recent exam history.
* Recommended next practice.
* Performance charts built with Recharts.
* A clear CTA to start a new practice exam.

Only show real user-specific data. Provide good empty states for new users.

Use skeleton loading states where appropriate.

## 10. EXAM ENGINE

Build a real examination engine, not a static quiz.

### Exam workflow

1. Participant opens an available exam.
2. Participant sees exam instructions, question count, duration, scoring policy, and relevant rules.
3. Participant confirms readiness and starts the exam.
4. The server creates an exam attempt and records the authoritative start time and deadline.
5. Questions are displayed with a countdown timer and question navigator.
6. Answers are saved progressively to the database.
7. The participant can navigate between questions.
8. The participant can mark questions for review.
9. The interface clearly distinguishes answered, unanswered, current, and marked-for-review questions.
10. The participant can review their answers before submission if time remains.
11. The system requests confirmation before final submission.
12. The server finalizes the attempt, calculates the score, and stores the result.
13. If the deadline passes, the server finalizes the attempt according to the configured timeout policy.

### Exam interface

Use a distraction-free exam layout.

Display:

* Exam title and category.
* Countdown timer.
* Current question number.
* Total question count.
* Question content.
* Answer options.
* Question navigator.
* Mark-for-review control.
* Previous and next controls.
* Submit button.
* Progress indicator.

Make the interface keyboard accessible and responsive.

Do not allow the client clock alone to determine whether an examination has expired. The server must validate the deadline.

Prevent duplicate finalization, duplicate score records, and answer updates after an attempt has been finalized.

Handle page refresh, network interruptions, duplicate requests, and temporary connection failures gracefully.

Use idempotent submission logic and appropriate database transactions.

If the participant loses connection, preserve unsynchronized answers safely where feasible and reconcile them with the server after reconnection. Clearly indicate whether answers have been saved.

Never silently claim that an answer has been saved when the server has not confirmed persistence.

## 11. OFFICIAL SKD STRUCTURE AND SCORING

The application must distinguish between a configurable practice template and an officially verified CPNS SKD specification.

For the conventional 110-question SKD format, support the following configurable template:

* TWK: 30 questions.
* TIU: 35 questions.
* TKP: 45 questions.
* Total: 110 questions.
* Duration: 100 minutes.

Do not hardcode these values throughout the application. Store exam composition and duration in configurable exam settings.

Important: Verify the applicable recruitment-year rules and current official regulations before presenting any configuration as the official standard. The above is a reference template, not a guarantee that every future selection will use identical rules.

### TWK — Tes Wawasan Kebangsaan

Support multiple-choice questions on relevant national knowledge, including:

* Pancasila.
* The 1945 Constitution.
* The Republic of Indonesia and its constitutional system.
* Bhinneka Tunggal Ika.
* National unity and integrity.
* National history and civic knowledge.
* Other officially applicable competencies.

### TIU — Tes Intelegensia Umum

Support appropriate question types, including:

* Verbal reasoning.
* Analogies.
* Synonyms and antonyms.
* Numerical reasoning.
* Arithmetic and quantitative problem solving.
* Number sequences.
* Logical reasoning.
* Analytical reasoning.
* Figural reasoning, if supported by the question renderer.

### TKP — Tes Karakteristik Pribadi

Support scenario-based questions measuring relevant workplace and public-service competencies, such as:

* Public service orientation.
* Professionalism.
* Social and cultural sensitivity.
* Digital literacy and adaptability.
* Integrity.
* Teamwork.
* Other competencies specified by applicable official rules.

TKP questions must support scored answer options, not only a single right/wrong answer.

### Scoring engine

Design a versioned, configurable scoring engine.

For TWK and TIU, support the configured correct-answer scoring rules.

For TKP, store a score value for each answer option and calculate the result according to the configured rules.

Do not assume a single permanent TKP scoring scheme.

Store:

* Raw score.
* Score by category.
* Correct and incorrect counts where applicable.
* Unanswered counts.
* Maximum possible score.
* Scoring rule version.
* Applicable passing thresholds.
* Whether the participant satisfies each configured threshold.
* Final outcome.

A participant must be able to see which category needs improvement without being forced to reveal individual answers.

Do not use hardcoded passing thresholds throughout the code. Store them in a versioned configuration associated with the relevant exam template.

Official passing thresholds and selection rules must be verified against current official sources for the relevant recruitment year.

For TKP, do not incorrectly classify every non-highest-scoring option as an ordinary wrong answer. Show the selected score and maximum score for that question when the participant explicitly opens the review.

## 12. SPECIAL FEATURE: COLLAPSIBLE ANSWER REVIEW

This is a critical product requirement.

After completing an exam, participants must be able to see their results without automatically seeing the correct answers or explanations.

The result page must initially show:

* Overall score.
* Score breakdown for TWK, TIU, and TKP.
* Correct, incorrect, and unanswered counts where meaningful.
* Passing-threshold status, based on the configured rules.
* Performance summary.
* A question-review section organized into collapsible cards or boxes.

### Review interface

Organize the review into categories such as:

* Jawaban Benar.
* Jawaban Salah.
* Tidak Dijawab.
* TKP: Skor Jawaban, where applicable.

Each question must initially appear as a compact, closed card.

Example:

[Soal 01 — TWK] [Benar] [Lihat Pembahasan]

When the participant opens the card, reveal:

* Full question text.
* The answer selected by the participant.
* The correct answer, when the question type has a defined correct answer.
* For TKP, the selected option score and the maximum option score.
* A clear explanation.
* The relevant learning category.
* A reference or source when available.

When the participant closes the card, hide the detailed answer and explanation again.

Additional requirements:

* All cards must be closed by default.
* Do not automatically expand the first question.
* Do not automatically reveal answers when the results page loads.
* Provide separate filters for correct, incorrect, unanswered, and category.
* Provide a search or question-number filter if practical.
* Include "Buka Semua" and "Tutup Semua" controls, but do not force their use.
* Support accessible keyboard interactions.
* Clearly distinguish status through text and icons, not color alone.
* Remember expansion state only for the current review session unless a different behavior is explicitly requested.
* The participant must still be able to view their score even when every answer card remains closed.

### Answer security

Never send correct answers, TKP option scores, or explanations for the entire exam to the browser during an active examination.

Before final submission, the client must not be able to obtain the answer key simply by inspecting API responses, React props, serialized page data, or network requests.

After the attempt has been finalized, allow the server to provide answer-review data through an authorized endpoint or server-rendered result page.

The result review must only be available to the owner of the attempt and authorized administrators.

The collapse behavior is a presentation feature, not a security boundary. Correct answers should be protected on the server until the exam has been finalized.

## 13. LEARNING MATERIALS

Create a dedicated learning center.

Organize all content under:

* TWK.
* TIU.
* TKP.

Each category must support:

* Topic list.
* Search.
* Topic descriptions.
* Rich-text learning content.
* Headings and subheadings.
* Examples.
* Practice tips.
* Related questions, when available.
* Reading progress.
* Completion status.
* Bookmarks or saved materials if practical.

Use a reusable content model rather than separate hardcoded pages for every lesson.

Allow administrators to create, edit, publish, unpublish, and categorize learning materials.

Only published materials should be visible to ordinary participants.

Use accessible typography and a comfortable reading width.

Learning materials must be usable on mobile devices.

Do not fabricate official quotations, legal references, or authoritative claims. Store source references and verification notes for content that relies on official rules.

## 14. ADMIN APPLICATION

Build a separate admin experience using `/admin` routes.

The admin area must have its own navigation structure, permissions, dashboard, and layout. It must not expose participant-only controls as administrative security mechanisms.

### Admin dashboard

Display:

* Total registered users.
* Active and suspended users.
* Total question bank entries.
* Published and draft exam packages.
* Total exam attempts.
* Recent platform activity.
* Question category distribution.
* Score distribution and platform usage charts using Recharts.

All statistics must be calculated from database data.

### User management

Support:

* User list.
* Search and pagination.
* Filter by role and status.
* View user details.
* Activate or suspend accounts.
* Assign roles through authorized admin actions.
* View examination history.
* Reset access or initiate password recovery through a secure workflow.

Prevent unauthorized self-promotion and privilege escalation.

### Question bank management

Support full CRUD operations for questions.

Each question should contain, as appropriate:

* Stable ID.
* Category: TWK, TIU, or TKP.
* Topic.
* Difficulty level.
* Question text.
* Optional image or figure.
* Answer options.
* Correct-answer definition for objectively scored questions.
* TKP option scores when applicable.
* Explanation.
* Source/reference.
* Publication status.
* Author and timestamps.
* Version information.

Support question creation, editing, duplication, archiving, filtering, and pagination.

Provide form validation and useful error messages.

Where practical, provide bulk import/export using a documented CSV or JSON template, including validation reports for invalid rows.

### Exam package management

Allow administrators to:

* Create exam packages.
* Set title, description, duration, and availability.
* Configure category composition.
* Configure scoring rules and passing thresholds.
* Select questions.
* Randomize question order when enabled.
* Randomize answer option order when enabled and safe for the question type.
* Publish, unpublish, and archive packages.
* Preview an exam before publishing.

Ensure published exams and active attempts remain consistent when an administrator edits a question. Use immutable snapshots or question versions where necessary so historical scores cannot silently change.

### Learning content management

Support content creation, editing, previewing, categorization, and publishing.

### Admin audit log

Record sensitive actions such as:

* Role changes.
* Account suspension.
* Question publication and modification.
* Exam setting changes.
* Scoring rule changes.

Store the actor, action, affected entity, timestamp, and appropriate metadata. Never store passwords, access tokens, or other secrets in the audit log.

## 15. DATABASE DATA MODEL

Design a normalized relational schema appropriate for PostgreSQL.

Include entities equivalent to:

* User.
* UserProfile, if necessary.
* Session or authentication provider models.
* ExamTemplate or ExamPackage.
* ExamCategoryConfiguration.
* Question.
* QuestionVersion.
* AnswerOption.
* ExamAttempt.
* AttemptQuestionSnapshot.
* AttemptAnswer.
* AttemptScore.
* LearningMaterial.
* LearningProgress.
* Bookmark, if implemented.
* PlatformSetting.
* AdminAuditLog.

Adjust the model to the selected authentication provider and ORM.

Use foreign keys, unique constraints, appropriate indexes, timestamps, and transactional updates.

Avoid storing all questions, users, or examination answers inside one JSON field.

JSON columns may be appropriate for versioned configuration snapshots, but should not replace relational structure for core entities.

Use database-level constraints where they improve integrity.

Make question order, option order, scoring policy, duration, and other historically relevant exam settings reproducible for each attempt.

A historical result must remain stable even when the underlying question bank changes later.

## 16. API AND SERVER ARCHITECTURE

Use Next.js server components for read-heavy pages where appropriate.

Use client components only where interaction is needed.

Implement protected server actions or route handlers with clear validation and authorization.

Examples of application operations:

* Create an exam attempt.
* Retrieve an authorized attempt's questions.
* Save an answer.
* Mark or unmark a question for review.
* Submit an exam.
* Calculate and persist the final score.
* Retrieve an authorized result summary.
* Retrieve detailed answer reviews after finalization.
* Manage users and roles.
* Manage questions and exam packages.
* Publish learning materials.

Every write operation must validate its input with Zod or an equivalent schema.

Enforce authorization and ownership checks on the server for every sensitive operation.

Use pagination for large collections.

Avoid N+1 database queries.

Do not expose secrets or privileged database credentials to client bundles.

Do not use service-role credentials in browser code.

Use safe error responses without leaking stack traces, internal database details, or answer keys.

## 17. SECURITY AND RELIABILITY

Implement appropriate protections against:

* Unauthorized access.
* Insecure direct object references.
* Role escalation.
* Cross-site scripting.
* Cross-site request forgery where applicable.
* Injection.
* Brute-force login attempts.
* Excessive API requests.
* Exposure of exam answer keys.
* Duplicate exam submission.
* Unauthorized score modification.
* Manipulation of client-side timers.
* Unvalidated file uploads.
* Accidental exposure of private user data.

Use secure environment-variable handling.

Restrict uploaded file types and sizes if file uploads are implemented.

Do not promise perfect cheating prevention. Document reasonable MVP limitations and possible future improvements.

## 18. PERFORMANCE, ACCESSIBILITY, AND SEO

Requirements:

* Responsive layouts.
* Semantic HTML.
* Accessible form labels.
* Keyboard-accessible navigation.
* Visible focus indicators.
* Accessible dialogs and collapsible sections.
* Appropriate contrast.
* Reduced-motion support.
* Optimized images and fonts.
* Efficient database queries.
* Loading, empty, success, and error states.
* Metadata and SEO for public pages.
* No unnecessary client-side JavaScript.
* No horizontal overflow on mobile.
* Clear confirmation for destructive actions.

The examination interface must prioritize stability, readability, and low distraction over decorative animation.

## 19. TESTING AND ACCEPTANCE CRITERIA

Write tests for important business logic and security boundaries.

At minimum, verify the following:

1. A visitor can access the landing page.
2. A visitor can register and log in.
3. A participant cannot access admin routes or admin APIs.
4. A participant cannot read another participant's results.
5. A participant cannot retrieve correct answers before final submission.
6. TWK and TIU scoring follow the configured answer rules.
7. TKP scoring supports weighted options.
8. Unanswered questions are scored according to the configured policy.
9. Answers persist across navigation and page refresh.
10. A submission cannot be finalized twice.
11. Expired examinations cannot be extended by manipulating the browser clock.
12. Historical results remain unchanged after question edits.
13. Result cards are collapsed by default.
14. Opening a review card reveals the answer and explanation only after finalization.
15. Closing a review card hides its detailed content.
16. Category filters work correctly.
17. Admin CRUD operations persist in the database.
18. Learning materials respect publication status.
19. Sidebar collapse, expansion, and mobile drawer work correctly.
20. The application builds successfully for deployment.

Test important edge cases: concurrent answer saves, network failures, zero answered questions, timeout submission, invalid options, deleted or archived questions, and changed exam settings.

Use a browser-based end-to-end test suite for critical participant and admin flows.

Do not claim that tests pass unless they have actually been executed.

## 20. DEPLOYMENT

Prepare the project for Vercel deployment.

Provide:

* Complete source code.
* `.env.example`.
* Database schema and migrations.
* Development seed script.
* Secure admin bootstrap instructions.
* README in Indonesian.
* Local development instructions.
* Database setup instructions.
* Deployment instructions.
* Test commands.
* Build commands.
* Database migration instructions for deployment.
* Backup and export recommendations.
* A description of free-tier limits and operational risks.

Use environment variables for production configuration.

Do not commit real credentials or production database URLs.

Do not run destructive database operations against production without explicit approval.

Ensure migrations are reproducible and safe to run during deployment.

## 21. IMPLEMENTATION WORKFLOW

Follow this sequence:

### Phase 1 — Inspect and plan

* Inspect the current workspace and existing files.
* Identify available MCP tools, including Context7.
* Consult current official documentation.
* Select the database and authentication architecture.
* Write an architecture document.
* Write the initial database schema plan.
* Identify major technical risks.
* Present a concise implementation plan.

Do not overwrite an existing working project without inspecting it first.

### Phase 2 — Foundation

* Initialize or adapt the Next.js project.
* Configure strict TypeScript.
* Configure Tailwind CSS and shadcn/ui.
* Integrate compatible Preline patterns.
* Configure Motion for React.
* Configure Recharts.
* Configure environment variables.
* Set up the database, ORM, migrations, and authentication.
* Create the base design system.

### Phase 3 — Public website and authentication

* Build the landing page.
* Build login, registration, and password recovery.
* Implement role-based authorization.
* Add appropriate loading, error, and validation states.

### Phase 4 — Participant dashboard

* Build the sidebar-only application shell.
* Implement dashboard summaries.
* Add real database-backed statistics.
* Build examination history and profile pages.
* Implement responsive layouts.

### Phase 5 — Examination engine

* Build the examination workflow.
* Implement timer and server-side deadline validation.
* Implement answer persistence.
* Implement question navigation and marking.
* Implement TWK, TIU, and TKP scoring.
* Implement finalization and historical snapshots.
* Build the collapsible answer review.

### Phase 6 — Learning center

* Build TWK, TIU, and TKP learning pages.
* Implement searchable and categorized content.
* Add progress tracking.
* Implement admin-managed publishing.

### Phase 7 — Administration

* Build admin dashboard and analytics.
* Build user management.
* Build question CRUD.
* Build exam package management.
* Build learning content management.
* Implement audit logging.

### Phase 8 — Quality assurance

* Run linting, type checks, unit tests, integration tests, and end-to-end tests.
* Fix errors instead of suppressing them.
* Verify authorization boundaries.
* Verify exam scoring against test fixtures.
* Verify the collapsed answer-review behavior.
* Test responsive layouts.
* Run a production build.

### Phase 9 — Delivery

* Summarize the implemented features.
* List important architecture decisions and their rationale.
* List files created and modified.
* Explain environment setup.
* Explain database initialization.
* Explain how to create the first administrator securely.
* Provide exact commands to run the application and tests.
* Document known limitations and remaining tasks.

## 22. ENGINEERING RULES

* Use TypeScript throughout the application.
* Avoid `any` unless strictly necessary and documented.
* Avoid large monolithic components.
* Separate UI, business logic, database access, and validation.
* Use reusable components and consistent naming.
* Do not hardcode secrets.
* Do not fabricate data for real analytics.
* Do not leave core functions as TODOs or nonfunctional placeholders.
* Do not use mock data as the permanent implementation.
* Do not expose answer keys during active exams.
* Do not trust client-side authorization, scores, or time calculations.
* Do not install unnecessary dependencies.
* Do not disable TypeScript or lint rules merely to make the build pass.
* Keep the README and architecture documentation synchronized with the implementation.
* When an external service requires credentials, document the setup and report what cannot be verified without them.

## 23. DEFINITION OF DONE

The MVP is complete only when:

* The application starts locally.
* The database is connected and migrations run successfully.
* Authentication works.
* Participant and admin authorization work independently.
* Users can take a timed examination.
* Answers persist.
* TWK, TIU, and TKP scores are calculated correctly according to configuration.
* Final results are saved.
* Answer reviews remain collapsed until the participant chooses to open them.
* Learning materials are available and managed through the admin interface.
* Admins can manage users, questions, exam packages, and learning content.
* The interface is responsive and accessible.
* Core tests pass.
* The production build succeeds.
* Setup and deployment instructions are complete.

Begin by inspecting the workspace and available Context7 MCP tools. Then propose the architecture and start implementation. Do not stop after generating a plan or mockup; continue building and validating the working MVP.
