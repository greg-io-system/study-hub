/* Study Hub -- "This Week" data. GENERATED, whole-file replace.
   Source: projects/GHS/week-view.md (CC regenerates on each Classroom pull).
   Do not hand-edit; do not fold into lessons.js (different lifecycles).

   Shape (two weeks at a glance, then further out):
     window.STUDY_WEEK = {
       updated: "YYYY-MM-DD",        // panel hides itself if > 7 days old
       label: "Sep 28 – Oct 2",      // THIS WEEK range
       items: [ ROW ],               // this week
       nextLabel: "Oct 5 – Oct 9",   // NEXT WEEK range
       next:  [ ROW ],               // next week
       ahead: [ { date:"YYYY-MM-DD" or free text, subject?, subjectName, what } ],
       ask:   [ { q, subject?, subjectName } ]  // "Quick questions" for Kelly
     }
   ask = the sweep report's "What to ask Kelly", forward-looking only (dates,
   tests, scope -- never "did you turn in"). The hub adds one standing
   question ("anything announced in class?") itself. Answers post to Greg's
   Google Form "Study Hub - Notes from Kelly" -> its response Sheet.
     ROW = { day, date:"YYYY-MM-DD", subject:<id from lessons.js or null>,
             subjectName, what, help?, helpFile? }
   Rows/ahead items whose date has fully passed drop out on the page by
   themselves. Keep ahead to ~4-5 short lines (one line each).
   Tone rule: forward-looking help only. No "missing"/"late" items ever --
   that list stays in Greg's week-view, not here. */
window.STUDY_WEEK = {
  updated: "2026-12-14",
  /* 2026-12-14 Mon after school: Anatomy Phineas Gage "Case Study" is a Classroom item due TONIGHT 11:59 PM (20 pts; the calendar said Tue) + a "Nervous System Study App" for the exam; English For Tuesday (12/15) = Plato's Allegory of the Cave (read, annotate, paragraphs on "Plato created the Allegory of the Cave in order to argue ___"); WH "Causation: Black Death Reading" posted with the Unit 3 study guide + Blooket in Week 17, and Mr. Angelopulos posted the Wed/Thu finals schedule; ask list: English question now quotes Monday's "Final 2 Days" */
  /* 2026-12-13 Sun later: Algebra Tue 12/15 + Wed 12/16 final rows' help chips now go to the new Fall Final FULL SOLUTIONS page (real questions, KEY answers + work, both paper and folder versions; traced 12/13, Greg: full work/correct answers); the new-numbers prep page is named in the row text */
  /* 2026-12-13 Sun: nothing new in any source; window rolled to Dec 13-18 (finals) / Dec 21-25 (winter break) -- tonight's three Sunday rows stay at the top until they pass; Algebra FRQ final row warns that Kelly's paper review sheet #4 has different totals from the digital review, so the KEY won't match (paper photos from Greg); ask list unchanged (no answers) */
  /* 2026-12-12 Sat later: Fall Final prep re-published with the 12-11 Final Review additions (traced 12/12); Wed 12/16 MC final row gets its time, 4th Block Final 1:50-3:15 PM */
  /* 2026-12-12 Sat: Algebra FRQ final row adds Mrs. Howard's new "12-11 Notes Final Review" (Unit 4 Class Notes folder, posted Sat 12:50 PM); nothing else new in any source; ask list unchanged (no answers) */
  /* 2026-12-11 Fri evening: Algebra 2 Tue 12/15 FRQ final + Wed 12/16 MC final rows get their help chip (Fall Final prep, traced 12/11; GH-29) */
  /* 2026-12-11 Fri after school: ALGEBRA 2 FINAL is two parts -- FREE RESPONSE FINAL Tue 12/15 + MULTIPLE CHOICE FINAL on the Wed 12/16 block day, review materials folder posted; Anatomy Hyperdoc now due Sun 12/13 (Classroom) and Mrs. Kalec calls the 12/16 exam the "end-of-unit final"; WH Common Assessment form due tonight + "European International Trade & Bubonic Plague" due Sun 12/13; English For Monday (12/14) "On Morality"; finals start 8:45 AM (school calendar); ask list drops the answered Psych test, Anatomy final and Algebra final questions */
  /* 2026-12-09 Wed late: Fri 12/11 Psych Unit 3 test row gets its help chip (Development test prep, traced 12/9; GH-28) */
  /* 2026-12-09 Wed night: Kelly's hub answers -- PSYCH UNIT 3 (DEVELOPMENT) TEST Fri 12/11; ALGEBRA 2 FINAL EXAM Wed 12/16 (topics not yet known); Anatomy exam is multiple choice; not going on the jail trip; Sock Baby done; WH reading kept by her. Ask list narrowed to what's still unknown */
  /* 2026-12-09 Wed evening: WH End of Semester Update (via Greg) -- Sun 12/13 rewrite row adds the reflection assignment and the Unit 3 work deadline */
  /* 2026-12-09 Wed after school: WH Unit 3 Exam Study Guide posted (25 MC: ~20 comprehension, 5 synthesis; trade roads, SPICE of seven empires/regions, OpenStax 12.3) -- exam row says so; Anatomy Brain Dissection is now a Classroom item (40 pts, due Fri 12/11) + a Nervous System Quizlet for the exam; ask list drops the WH scope question (answered) and the Algebra Unit Review photo (test was today) */
  /* 2026-12-08 Tue night: WH Unit 3 exam row gets its help chip (Unit 3 exam prep + Empires Prep, both traced 12/8; GH-21, GH-22) */
  /* 2026-12-08 Tue night: Anatomy Wed 12/16 Nervous System Exam row gets its help chip (Unit 5 exam prep, traced 12/8; GH-20) */
  /* 2026-12-08 Tue evening: Algebra Unit 4 test rescheduled to Wed 12/9 (Greg); row moved, points to the 12/7 + 12/8 review notes; ask list keeps only the Unit Review photo */
  /* 2026-12-08 Tue after school: Anatomy NEW Calendar -- NERVOUS SYSTEM EXAM moves Fri 12/11 -> Wed 12/16 (finals day; the separate final cell is gone), Hyperdoc due Mon 12/14, Phineas Gage case study due Tue 12/15; WH Black Death Intro Paragraph (100 pts) due tonight; English For Thursday (Douglass, two paragraphs, labeled sentence types); Psych Erikson self-reflection + a sem 1 review Quizlet; French presents Fri 12/11 (confirmed); Algebra 12-7 + 12-8 review notes; ask list: Anatomy exam/final question, Algebra test-date question, French presentation question answered */
  /* 2026-12-07 Mon after school: window rolled to Dec 7-11 / Dec 14-18 (finals; the Anatomy final and WH Unit 3 exam move from ahead into next week); English For Tuesday (Learning to Read, two responses); Psych 3.4-3.6 quiz today + Unit 3 Progress Check Thu 11:30 PM (3 points back on the test); Anatomy Glial Cells Diagram due Wed; French Sondage due Thu, presented Fri/Mon; WH optional Aztecs DBQ Rewrite Sun 12/13; ask list drops two November WH questions, adds the French presentation day and the Psych Unit 3 test date */
  /* 2026-12-04 Fri after school (short sweep): English For Monday = timed Q3 on Boorstin's dissent vs. disagreement; Algebra test row notes the 12/2 + 12/4 notes and the paper Unit Review; Anatomy Concussion TED Talk is a Classroom form due Sun 12/6; ask list drops the past French quiz question, Algebra asks for a photo of the Unit Review */
  /* 2026-12-03 Thu after school: WH Aztecs DBQ (20 pts) due tonight 11:59 PM + Fri quiz is 10 questions with a Blooket review; English For Friday = first timed Q2 essay on the Spencer eulogy; Anatomy Brain Hat (30 pts, Fri 8 AM) + the Unit 5 Exam Review posted (Nervous System Exam row says so); Cocoa & Cram Tue 12/15 into ahead; ask list: the Anatomy review question narrowed to the exam format */
  /* 2026-12-01 Tue evening: Algebra worksheet row (WS3.6a, graded Wed) with its help chip -- the new Dividing Polynomials worksheet help page (traced 12/1) */
  /* 2026-12-01 Tue after school: Algebra homework worksheet graded at the start of class Wed + today's long-division notes; Anatomy Mouse Party (25 pts) due Wed; WH all seven Empires decks posted, Unit 2 recovery assignment details (handwritten, due start of class Fri 12/11), OpenStax 12.3 before the Unit 3 exam; French Edpuzzle on superlatives; finals blocks from the school calendar (periods 1-4 Wed 12/16, 5-7 Thu 12/17); ask list drops the "which empire" question and the which-day finals questions */
  /* 2026-11-30 Mon after school: French QUIZ Fri 12/4 on the cinema vocab notes (Chapitre 9) + Gimkit practice Tue; English tropes chart on the Diana eulogy for Thu block day; Psych Sock Baby Project (35 pts, due Fri 12/11); ask list swaps the Baby Book question for the sock-baby start date */
  /* 2026-11-30 Mon: WH schedule post (Aztec DBQ in class Wed 12/2, quiz Fri 12/4 confirmed, open-note reading assessment + Unit 2 recovery Fri 12/11, UNIT 3 EXAM Dec 16/17 all MC no notes); Algebra QUIZ Wed 12/2 block + UNIT TEST Tue 12/8; Anatomy calendar edited (Mouse Party Tue, Brain Diagram due Fri 12/4); English last day for any work Mon 12/7 before class; ask list refreshed */
  /* 2026-11-29 Sun late (2): finals days are Wed 12/16 + Thu 12/17 (Greg); ahead line + finals questions say so */
  /* 2026-11-29 Sun late: ask list adds one finals question per class (finals week Dec 14-18; Greg: finals swept daily) */
  /* 2026-11-29 Sun night: ask list adds the Anatomy exam review + format question (GH-20 Pass 2 waits on the review) */
  /* 2026-11-29 Sun evening: Fri 12/4 WH open-note quiz row gets its help chip (Empires quiz prep page, traced 11/29; GH-22) */
  /* 2026-11-29 Sun: nothing new in any source; window rolled to Nov 30-Dec 4 / Dec 7-11 (the Anatomy Dec 7-11 items, the Nervous System Exam among them, move from ahead into next week; Psych AMSCO 3.5-3.6 due 12/8 from the lecture agenda slide); ask list unchanged (no answers) */
  /* 2026-11-26 Thu (Thanksgiving): window rolled to Nov 23-27 / Nov 30-Dec 4; English break work for Mon 11/30 (Dave Barry "Turkeys in the Kitchen" + a timed Q3); WH presentations Tue + OPEN-NOTE QUIZ Fri move from ahead into next week; Anatomy labs from the Unit 5 Calendar; Psych Week 15 Development study materials (posted 11/24); ask list adds the Psych test date + the Baby Book */
  /* 2026-11-20 Fri midday: WH presentations continue Tue 12/1 (Kelly's group presents then), review activity Mon 11/30, OPEN-NOTE QUIZ ~Dec 4 on the presentations; Anatomy Candy Neuron is a Classroom item due today; ask list narrows the Empires question to which empire */
  /* 2026-11-19 Thu after school: English Friday essay row adds the hand-in (REPLY with its own Google Doc; read aloud to your Constitution) and Thursday's notes; ask list drops the essay question (answered by the email) */
  /* 2026-11-18 Wed night: Psych test scope from Greg -- 2.2 through 2.8, all multiple choice; row says which prep-page sections; scope question dropped from the ask list */
  /* 2026-11-18 Wed evening: Psych Cognition test moved to THU 11/19 (from Greg); help chip to the new Cognition test prep page; ask list says Thursday */
  /* 2026-11-18 Wed midday: French Wed row (finish the week's work by end of class; Mr. Keirns back Thu for DA and Fri for class, retakes; Padlet reminder); ask list unchanged (no answers) */
  /* 2026-11-17 Tue evening: Psych Cognition test Fri 11/20 (from Greg, not in Classroom); WH Empires project is class work, not homework; ask list asks the Psych test scope */
  /* 2026-11-17 Tue after school: English For Thursday ("What is funny?", three layers of humor notes); French video project (40 pts, Fri); Anatomy Unit 5 Nervous System opened (Neuron Diagram Thu; exam Fri 12/11, final Wed 12/16 into ahead); ask list drops the French presentation question, adds the Psych jail field trip date */
  /* 2026-11-16 Mon after school: English For Tuesday (Mairs + Sontag, two academic paragraphs); ask list drops the calculator question (settled, GH-15) */
  /* 2026-11-16 Mon: French sub week (Mr. Keirns out: Edpuzzle tonight, pronunciation practice Tue, presentation instructions Tue); Psych Larry P podcast worksheet (today) + Unit 2 Progress Check (Wed 1:30 PM, 3 pts back on the test); WH Empires Presentation Project (25 pts, Fri); ask list refreshed */
  /* 2026-11-15 Sun late: Monday's English row's help chip now points to the Sontag method guide (was the Terms Library) */
  /* 2026-11-15 Sun night: ask list adds the Algebra calculator question (GHS ledger GH-15) */
  /* 2026-11-15 Sun evening: Algebra test row's help chip now points to the problem-by-problem review page */
  /* 2026-11-15 Sun: nothing new in any source; ask list unchanged (no answers) */
  /* 2026-11-14 Sat: nothing new in any source; window rolled to Nov 16-20 / Nov 23-27 (Thanksgiving Break moves from ahead into next); ask list unchanged (no answers) */
  /* 2026-11-13 Fri after school: English For Monday (Sontag on beauty) + the Fri 11/20 definition essay; Psych memory items (Loftus TED, Memory Types); French Padlet + weekly form; WH Trade Routes compare/contrast; Anatomy late-work-before-Monday; ask list refreshed */
  /* 2026-11-12 Thu after school: English For Friday (Gilb "Pride", argument of definition of "Time"); French Wayground practice due date moved to Thu 11/19 2:30 PM; ask list adds the English definitional essay */
  /* 2026-11-11 Wed after school: Anatomy quiz (22 pts) + Ambient Temperature Lab (30 pts, Classroom due today vs calendar 11/17); WH State of the World 820 question sheet + Silk Roads exit ticket; ask list refreshed */
  /* 2026-11-10 Tue evening: Body Muscle Flashcards help chip added to Wednesday's Anatomy quiz row */
  /* 2026-11-10 Tue after school: Algebra Unit 3 test Mon 11/16 (postponed) + review sheet; French Wayground practice (Wed 11 AM); English For Thursday ("What is time?" + Zadeh); Psych AMSCO pp. 361-381 (Mon 11/16); ask list drops the Algebra question */
  /* 2026-11-09 Mon after school: English For Tuesday ("What is money?" three F/O/E charts); Psych 2.7-2.8 quiz; WH Commerce & Culture notes; Anatomy Exam Study Helper app added to the exam row */
  /* 2026-11-08 Sun: Anatomy "Body Muscle Quizzer" study app (posted Sat) added to Wednesday's quiz row */
  /* 2026-11-07 Sat: window rolled to Nov 9-13 / Nov 16-20; English For Monday ("What is a city?" argument of definition); Anatomy exam moves from ahead into next week */
  /* 2026-11-06 Fri midday: French Weekly Engagement Reflection (12 pts, today); WH "The World in 820 Readings" + self assessment form; ask list swaps the past debate question for the 820 readings */
  /* 2026-11-05 Thu after school: English For Friday (Haile "Going It Alone", developed response + reverse outline); ask list drops "today" from the debate question */
  /* 2026-11-04 Wed after school: WH "Universal Museums Debate" (100 pts, Thu 11:59 PM); ask list adds the exit ticket/debate question */
  /* 2026-11-04 Wed midday: French sub-day work (Edpuzzle 100 pts tonight, PC vs Imparfait 10 pts today); Anatomy quiz 20 pts; Psych Cognition Study Materials posted; ask list adds the Cognition test date */
  /* 2026-11-03 Tue after school: English For Thursday (Staples, five developed responses); French extra credit Wed 5-7 PM; ask list refreshed */
  /* 2026-11-02 Mon after school: English For Tuesday (Chau, line of reasoning); Psych S&P study guide + Cognition reading (11/9); Anatomy muscle list; Body Muscles Quiz moved to Wed 11/11 (calendar re-read) */
  /* 2026-11-02 Mon morning: window rolled to Nov 2-6 / Nov 9-13; French "Rejoindre les 2 Padlets" (5 pts, today); WH test-day reminders; Anatomy Wed quiz = Head & Neck Muscle Quiz */
  /* 2026-10-30 Fri after school: Anatomy "Facial Expression Lab" (25 pts, Classroom due Sun 11/1) + Innerbody muscle guide; English For Monday Q3 creativity paragraphs */
  /* 2026-10-29 Thu after school: Psych "Depth Perception Scavenger Hunt" (15 pts, Fri); English For Friday "The Creativity Crisis" */
  /* 2026-10-28 Wed after school: WH "Religions Research" (100 pts, Fri 11:59 PM) + Blooket review link */
  /* 2026-10-28 Wed: WH Unit 2 study guide posted (test details); Anatomy Unit 4 Exam Review + Chicken Limb Dissection (Thu); French Halloween vocab to study */
  label: "Dec 13 – Dec 18 (finals)",
  items: [
    {
      day: "Sun", date: "2026-12-13",
      subject: "world-history", subjectName: "World History",
      what: "OPTIONAL: \"Aztecs DBQ Rewrite\" due 11:59 PM. Rewrite your Aztecs DBQ using the handout in your copy of the assignment, for up to half credit back on your original essay. Mr. Angelopulos's End of Semester Update: do BOTH the rewrite and the reflection assignment in Google Classroom. No late rewrites. Sunday 11:59 PM is also his last day to accept any Unit 3 work."
    },
    {
      day: "Sun", date: "2026-12-13",
      subject: "world-history", subjectName: "World History",
      what: "\"European International Trade & Bubonic Plague\" due 11:59 PM (10 points, posted Friday 10:13 AM): your work goes in your own copy of the Doc attached in Classroom."
    },
    {
      day: "Sun", date: "2026-12-13",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "\"Peripheral Nervous System Hyperdoc\" due 11:59 PM (25 points; your copy is \"Peripheral Nervous System and Pain\" in Classroom). Classroom says Sunday; the calendar said Mon 12/14. It covers two Exam Review topics -- sympathetic vs. parasympathetic, and pain -- so it doubles as exam study."
    },
    {
      day: "Mon", date: "2026-12-14",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "\"Case Study\" DUE TONIGHT 11:59 PM in Classroom (20 points, posted 8:05 AM): your own copy of \"The Curious Case of Phineas Gage\" is attached. (The NEW Calendar said Tuesday; Classroom says tonight.) Also today: grade Lab 21. NEW for the exam: Mrs. Kalec posted a \"Nervous System Study App\" (10:17 AM, Unit 5 in Classwork)."
    },
    {
      day: "Mon", date: "2026-12-14",
      subject: "ap-english", subjectName: "AP English",
      what: "DUE BEFORE CLASS, as a REPLY to \"For Monday (12/14) - On Morality\" with a link to your document: open the instructions document linked in the email (\"THIS DOCUMENT\"), make your own copy, and do your annotations and writing in it. Mr. Evans calls it one of the most difficult and important pieces of the course -- take the time. Start your reading from EXIGENCE: find the writer's reason to pick up the pen, then yours in relation to it. It is one of the last two readings of the semester, so start connecting it to the voices in your library.",
      help: "Terms Library (exigence ...)",
      helpFile: "lessons/ap-lang-terms-library.html"
    },
    {
      day: "Tue", date: "2026-12-15",
      subject: "algebra-2", subjectName: "Algebra 2",
      what: "ALGEBRA 2 FREE RESPONSE FINAL EXAM -- Tuesday 12/15 (Mrs. Howard, \"Free Response and Multiple Choice Final Exam Practice\", posted Friday). Review materials are in the Drive folder linked from that assignment: \"A2: FRQ Fall Final Review\" (with a KEY) and \"Fall Final MC Alg PRACTICE TEST\". The practice assignment is worth 100 points. NEW Saturday: Mrs. Howard's \"12-11 Notes Final Review\" in the stream's \"Unit 4 Class Notes\" folder -- her own final review, so work through it too. NEW Sunday: the FULL SOLUTIONS page below -- your real FRQ review questions with the correct answers and every step. Your PAPER copy has different totals in #4 (Echo Mountain: $21,696.90 and $36,747.15) from the folder version ($23,550 and $44,175), and different wording in #9g; the page works both versions. For extra practice with new numbers, the Algebra subject on the hub also has \"Fall Final Prep\".",
      help: "Fall Final: full solutions (FRQ + MC)",
      helpFile: "lessons/algebra-2-fall-final-solutions.html"
    },
    {
      day: "Tue", date: "2026-12-15",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "Review day for Wednesday's exam (NEW Calendar). After school: Cocoa & Cram, 3:15-4:15 PM (school calendar) -- the day before finals."
    },
    {
      day: "Tue", date: "2026-12-15",
      subject: "ap-english", subjectName: "AP English",
      what: "DUE BEFORE CLASS, as a REPLY to \"For Tuesday (12/15) - The Allegory of the Cave\" with a link to your document. First, a consideration: Didion closes \"On Morality\" with \"And I suspect we are already there\" -- where was \"there\" in 1965, and where are we in 2026? Then read Plato's Allegory of the Cave as an ARGUMENT (not the conventional-wisdom \"hidden reality\" reading): open the instructions document linked in the email (\"THIS DOCUMENT\"), make your own copy, annotate in it, and write the paragraphs that complete: \"Plato created the Allegory of the Cave in order to argue ___.\" Read all context and instructions carefully.",
      help: "Terms Library",
      helpFile: "lessons/ap-lang-terms-library.html"
    },
    {
      day: "Wed", date: "2026-12-16",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "NERVOUS SYSTEM EXAM (moved here from Fri 12/11 on Mrs. Kalec's NEW Calendar; finals today = Blocks 1-4). Mrs. Kalec's Friday post calls it the \"end-of-unit final\". Multiple choice (your hub answer). The \"Exam Review\" she posted 12/3 (the Unit 5 Exam Review doc: 23 things to know, from neurons and neurotransmitters to the brain, cranial nerves, glial cells, concussions and disorders) is your checklist -- the prep page walks it bullet by bullet. NEW Tue 12/15 on the prep page: sympathetic vs. parasympathetic, how the body interprets pain, and all 12 cranial nerves with their jobs. Use your own Lab 19 and Concussion TED Talk answers for those two bullets. New in Classroom 12/9: a \"Nervous System Quizlet\" from Mrs. Kalec for practice; NEW Mon 12/14: a \"Nervous System Study App\". Anatomy is 1st block: 8:45-10:10 AM (finals schedule).",
      help: "Unit 5 exam prep: every review bullet + practice quiz",
      helpFile: "lessons/hap-unit-5-nervous-system-exam-prep.html"
    },
    {
      day: "Wed", date: "2026-12-16",
      subject: "world-history", subjectName: "World History",
      what: "World History UNIT 3 EXAM, Dec 16 or 17 (World History is period 3, so likely Wednesday): all multiple choice, no notes. STUDY GUIDE POSTED 12/9 (\"Unit 3 Study Guide\" in Classroom): 25 multiple-choice questions, about 20 comprehension and 5 synthesis. Know: cause and effect of trade and how the trade routes compare; what trade was like on the Silk Roads, the Sea Roads and the Sand Roads; SPICE for West Africa, Aztec, Inca, Mongol, Song China, Byzantine and Medieval Europe; and OpenStax 12.3 (Border States: Sogdiana, Korea, and Japan). Two prep pages: the trade roads, Medieval Europe and 12.3 (the chip), and Empires Prep for all seven presentations (linked from it). NEW Mon 12/14: \"Causation: Black Death Reading\" (a Doc, \"Trade Networks and The Black Death Reading\") posted in Week 17 beside the study guide and the Blooket review -- the prep page now covers it (\"The Black Death reading\" in section 2, and Practice Part D). NEW Tue 12/15 on the prep page: his three trade-route readings side by side, the newer human-flea theory of the plague, and Practice Part E. If Wednesday: 3rd Block Final, 12:20-1:45 PM (finals schedule Mr. Angelopulos posted Monday).",
      help: "Unit 3 exam prep (+ Empires Prep)",
      helpFile: "lessons/world-history-unit-3-exam-prep.html"
    },
    {
      day: "Wed", date: "2026-12-16",
      subject: "algebra-2", subjectName: "Algebra 2",
      what: "ALGEBRA 2 MULTIPLE CHOICE FINAL EXAM -- on your scheduled block day: Algebra is period 4, so the 4th Block Final, 1:50-3:15 PM (the finals schedule in Mrs. Howard's 12-11 Final Review notes). The free-response part is Tuesday. Practice: \"Fall Final MC Alg PRACTICE TEST\" in the review materials folder -- take it like a real test, check it with its Answer Section, then check your work on each question with the full solutions below (Part 2: all 20 practice-test questions, answer and work). More practice with new numbers: \"Fall Final Prep\" in the Algebra subject.",
      help: "Fall Final: full solutions (Part 2: MC 1-20)",
      helpFile: "lessons/algebra-2-fall-final-solutions.html"
    },
    {
      day: "Thu", date: "2026-12-17",
      subjectName: "School",
      what: "FINALS - Blocks 5-7, 8:45 AM to 1:45 PM (school calendar, re-read 12/11; Wednesday's finals also start 8:45, after Access 8:15-8:45). Fri Dec 18 = make-ups, 8:15 AM to noon."
    }
  ],
  nextLabel: "Dec 21 – Dec 25 (winter break)",
  next: [
    {
      day: "Mon", date: "2026-12-21",
      subjectName: "School",
      what: "No school -- winter break starts (school calendar)."
    }
  ],
  ahead: [
    { date: "2027-04-14", subjectName: "SAT + AP", what: "School-day SAT ~Apr 14; AP World May 6, English Lang May 12, Psych May 14" }
  ],
  ask: [
    { q: "AP Psych final: when is it, and what does it cover?", subject: "ap-psychology", subjectName: "AP Psychology" },
    { q: "AP English: Monday's email says \"Final 2 Days\". Is there an English final on Thu 12/17 (6th block, 10:15-11:40), and what is it -- a timed essay, MC, or the last two assignments?", subject: "ap-english", subjectName: "AP English" },
    { q: "French final: when is it, and is it written, oral, or both?", subject: "ap-french", subjectName: "Français" }
  ]
};
