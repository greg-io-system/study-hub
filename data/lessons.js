/* Study Hub -- content manifest.
   This is the single source of truth for what appears on the hub, AND the TOC.
   Loaded via <script src> so it works on the live site AND opened locally.

   Shape:
     window.STUDY_HUB = {
       student: "Kelly",
       subjects: [
         { id, name, accent, blurb,
           weeks: [
             { range, theme, lessons: [ {title,topic,file,date,summary,tags} ] }
           ]
         }
       ]
     }

   - subjects render as a class grid on the landing page (newest content first
     is a per-week thing, not a per-subject thing -- order subjects however you
     like; Algebra 2 first for now).
   - weeks are listed NEWEST-FIRST; lessons within a week NEWEST-FIRST.
   - `theme` is the flexible week label: a unit/category for math
     ("Unit 0 · Functions"), a book chapter for history
     ("Ch. 2 · River Civilizations").
   - `accent` is the class colour (grid bar, week band, links).
   - Optional `status: "planned"` renders a class as a dashed, non-clickable
     "soon" tile. Omit a class entirely if it will never be on the hub.

   To add a lesson: drop its self-contained .html into /lessons/, then add an
   entry to the right subject's right week (create the week if new).
   To add a class: add a new subject object.
   BEFORE DEPLOY: run `node --check data/lessons.js` -- a broken manifest
   renders the hub blank. */
window.STUDY_HUB = {
  student: "Kelly",
  subjects: [
    {
      id: "algebra-2",
      name: "Algebra 2",
      accent: "#e8623d",
      blurb: "Concept-first lessons you can poke at. Drag the graphs — they show how the math actually works.",
      weeks: [
        {
          range: "Finals · Dec 15–16",
          theme: "Fall Final",
          lessons: [
            {
              title: "Fall Final — Full Solutions (FRQ Review + MC Practice Test)",
              topic: "Your real review questions, with the correct answers and every step of the work",
              file: "lessons/algebra-2-fall-final-solutions.html",
              date: "2026-12-13",
              summary: "The actual \"Fall Final FRQ Review (Calc OK)\" questions, #1–#10 and the Challenge, worked step by step to the teacher's KEY answers, then all 20 questions of the \"Fall Final MC Alg PRACTICE TEST\" with the answer and the work. Your PAPER sheet differs from the folder version in #4 (the dollar totals) and #9g (the wording), so both versions are worked. Try each part first, then open the solution and compare step by step.",
              tags: ["final", "free response", "multiple choice", "solutions"]
            },
            {
              title: "Fall Final Prep — Free Response + Multiple Choice",
              topic: "Mrs. Howard's Fall Final FRQ Review problem by problem, and every question type on the MC practice test",
              file: "lessons/algebra-2-fall-final-prep.html",
              date: "2026-12-11",
              summary: "For the FREE RESPONSE FINAL (Tue 12/15) and the MULTIPLE CHOICE FINAL (your block day). Part 1 follows the \"A2: FRQ Fall Final Review\" in order: sequences, vertex-form graphs, system word problems, piecewise graphs, height models, reading a polynomial graph, the open box. Each has the steps, a worked twin on new numbers and a try-it. Part 2 has one twin per question type on the MC practice test, answers hidden.",
              tags: ["final", "free response", "multiple choice", "review"]
            }
          ]
        },
        {
          range: "Since Nov 17",
          theme: "Unit 4 · Polynomials",
          lessons: [
            {
              title: "Dividing Polynomials — Worksheet Help & Quiz Prep",
              topic: "Mrs. Howard's box method and long division from the 11/30 and 12/1 notes, on new problems, for the WS3.6a worksheet and the quiz",
              file: "lessons/algebra-2-dividing-polynomials-worksheet-help.html",
              date: "2026-12-01",
              summary: "For the \"WS3.6a dividing polys\" worksheet (graded at the start of class Wed 12/2) and the quiz. A click-through box example, remainders and what they mean, a divisor that starts with a number, long division, solving by factoring, how to check your own answers, and practice with hidden answers. Every example is a new problem; the worksheet stays yours.",
              tags: ["polynomials", "dividing", "box method", "long division", "quiz prep"]
            },
            {
              title: "Unit 4 Polynomials — Test Prep",
              topic: "All of Mrs. Howard's Unit 4 notes through her 12/7 and 12/8 review: graphs, zeros, all three ways to divide, finding all zeros, describing a graph, the volume problem",
              file: "lessons/algebra-2-unit-4-polynomials-prep.html",
              date: "2026-12-08",
              summary: "For the Wed 12/9 unit test. Vocabulary, end behavior, zeros and multiplicity, turning points and intervals, solving by factoring, the box, long division and synthetic division (missing terms too), using known zeros to find all the zeros (imaginary ones included), a full written description of a graph, and the box-volume problem. Worked examples on new numbers, then 22 practice problems with hidden answers.",
              tags: ["polynomials", "synthetic division", "zeros", "test prep"]
            }
          ]
        },
        {
          range: "Since Oct 22",
          theme: "Unit 3 · Quadratics & Complex Numbers",
          lessons: [
            {
              title: "Unit 3 Review — Problem by Problem",
              topic: "Mrs. Howard's Unit 3 Review sheet in its own order, problems 1-9, step by step",
              file: "lessons/algebra-2-unit-3-review-problem-by-problem.html",
              date: "2026-11-15",
              summary: "Follows your review sheet problem by problem. For each one: exactly what to do, a worked twin with every line explained, then a try-it with the answer hidden. Includes how to read and draw the graphs in problems 4 and 5. Do the try-it, then the real problem on your sheet.",
              tags: ["test prep", "quadratics", "complex numbers", "graphing"],
              materials: [
                { kind: "examples", label: "Real answers (try first, then check)", file: "lessons/algebra-2-unit-3-review-real-answers.html" },
                { kind: "examples", label: "Problem by problem", file: "lessons/algebra-2-unit-3-review-problem-by-problem.html" },
                { kind: "link", label: "Mrs. Howard's A2: Unit 3 Review", url: "https://docs.google.com/document/d/14ptw2LDhjTekby3L0PkwhR-7yazL04p96IXhFVJmKWY/" }
              ]
            },
            {
              title: "Unit 3 Test — Review",
              topic: "Every problem type on Mrs. Howard's Unit 3 Review, taught on new numbers",
              file: "lessons/algebra-2-unit-3-test-review.html",
              date: "2026-11-14",
              summary: "For the Unit 3 test on Mon 11/16: factoring, completing the square and the quadratic formula; graphing a parabola and switching between standard, intercept and vertex form; thrown-object word problems; complex numbers, powers of i and square roots of negatives. Worked examples with different numbers, then 13 practice problems with hidden answers. Do your real review sheet yourself.",
              tags: ["test prep", "quadratics", "complex numbers", "practice"],
              materials: [
                { kind: "examples", label: "Test review + practice", file: "lessons/algebra-2-unit-3-test-review.html" },
                { kind: "link", label: "Mrs. Howard's A2: Unit 3 Review", url: "https://docs.google.com/document/d/14ptw2LDhjTekby3L0PkwhR-7yazL04p96IXhFVJmKWY/" }
              ]
            }
          ]
        },
        {
          range: "Since Oct 1",
          theme: "Unit 2 · Systems & Piecewise",
          lessons: [
            {
              title: "Unit 2: Homework & Test Prep",
              topic: "Everything for Unit 2 in one place, in the order to use it",
              file: "lessons/algebra-2-unit-2-walkthrough.html",
              date: "2026-10-10",
              summary: "Doing the homework? Start with button 1: it teaches every problem type on your two sheets, step by step. Studying for the test? Use button 2. Systems feel shaky? Button 3 goes back to the basics.",
              tags: ["homework help", "test prep", "systems", "piecewise"],
              materials: [
                { kind: "lesson",   label: "1 · Homework walkthrough (start here)", file: "lessons/algebra-2-unit-2-walkthrough.html" },
                { kind: "examples", label: "2 · Test review + practice",            file: "lessons/algebra-2-unit-2-test-review.html" },
                { kind: "examples", label: "3 · Systems lesson (basics)",           file: "lessons/systems-of-equations.html" }
              ]
            }
          ]
        },
        {
          range: "Sep 28 – Oct 2",
          theme: "Unit 2 · Systems & Piece-wise Functions",
          lessons: [
            {
              title: "Systems of Two Equations",
              topic: "Where two lines cross — one, none, or infinitely many solutions — and how to solve by graphing, substitution and elimination",
              file: "lessons/systems-of-equations.html",
              date: "2026-10-02",
              summary: "Drag two lines and watch the solution move: one crossing, parallel (no solution), or the same line (infinitely many). Then a worked twin for every kind of problem on the System of Two Equations worksheet: graphing (including standard form and vertical lines), substitution, elimination (multiply one, multiply both, out-of-order equations, fractions), writing your own system, and word problems (ticket prices, fee-plus-rate, counts, and the “is there enough information?” trap). Ends with 8 practice systems. Worksheet due Mon Oct 5.",
              tags: ["systems", "interactive", "worked examples", "word problems", "practice"],
              materials: [
                { kind: "lesson", label: "Interactive lesson", file: "lessons/systems-of-equations.html" }
              ]
            }
          ]
        },
        {
          range: "Sep 21 – Sep 25",
          theme: "Unit 1 Test review",
          lessons: [
            {
              title: "Unit 1 Test — Review",
              topic: "Functions + sequences, for the test Friday",
              file: "lessons/algebra-2-unit-1-test-review.html",
              date: "2026-09-20",
              summary: "For Friday's Unit 1 test. The functions half links your Function Machine & Transformations lessons; the sequences half is taught fresh — arithmetic vs geometric, the two explicit formulas, an interactive sequence builder (toggle +/× and watch the terms, formula and dot-graph), the word-problem 4-step, and a parallel-example self-check. Your actual review sheet stays yours.",
              tags: ["test prep", "unit 1", "sequences", "interactive"]
            }
          ]
        },
        {
          range: "Sep 14 – Sep 18",
          theme: "Unit 1 · Transformations",
          lessons: [
            {
              title: "Transformations Explorer",
              topic: "Shifting, stretching & flipping parent functions",
              file: "lessons/transformations-of-functions.html",
              date: "2026-09-10",
              summary: "Drag a, h, and k and watch any parent shape slide, stretch, or flip — vertex, domain, range and intercepts update live. Plus the story behind the math (the rubber-stamp picture) and a worked example for each parent family.",
              tags: ["functions", "graphs", "transformations"],
              materials: [
                { kind: "lesson",   label: "Interactive lesson", file: "lessons/transformations-of-functions.html" },
                { kind: "examples", label: "Why it works",       file: "lessons/transformations-why-it-works.html" },
                { kind: "examples", label: "Worked examples",    file: "lessons/transformations-worked-examples.html" }
              ]
            }
          ]
        },
        {
          range: "Aug 29 – Sep 4",
          theme: "Unit 0 · Functions",
          lessons: [
            {
              title: "The Function Machine",
              topic: "Function notation — inputs & outputs",
              file: "lessons/function-notation-inputs-outputs.html",
              date: "2026-08-28",
              summary: "What f(x) really means, one function shown four ways, evaluating step by step, reading values off a graph, and the vertical-line test.",
              tags: ["functions", "graphs", "domain & range"],
              materials: [
                { kind: "lesson",   label: "Interactive lesson", file: "lessons/function-notation-inputs-outputs.html" },
                { kind: "examples", label: "Worked examples",    file: "lessons/function-notation-examples.html" },
                { kind: "practice", label: "Practice",           file: "lessons/function-notation-practice.html" },
                { kind: "answers",  label: "Check answers",      file: "lessons/function-notation-answers.html" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "world-history",
      name: "World History",
      accent: "#178a68",
      blurb: "The story behind the chapters — causes, people, and why it mattered, not just dates to memorize.",
      weeks: [
        {
          range: "Dec 14 – Dec 18",
          theme: "Unit 3 Test/Exam · all multiple choice, no notes",
          lessons: [
            {
              title: "Unit 3 Exam Prep",
              topic: "Commerce & Culture (the trade roads), Medieval Europe, and OpenStax 12.3 (Sogdiana, Korea, Japan)",
              file: "lessons/world-history-unit-3-exam-prep.html",
              date: "2026-12-08",
              summary: "For the Unit 3 Test/Exam on Dec 16/17 (all multiple choice, no notes). Mr. Angelopulos's trade-roads notes with a four-road comparison table, his Medieval Europe notes (feudalism, the Church and the Crusades, Byzantium, the High Middle Ages, the Black Death), and the 12.3 reading he named. Practice: OpenStax's own 12.3 questions plus questions on his slides. Follows his Unit 3 Exam Study Guide line by line. New Dec 15: his Black Death reading (how trade spread the plague), with its own practice questions (Part D); his three trade-route readings side by side; and his Black Death class work, including the newer human-flea theory (Part E).",
              tags: ["exam prep", "trade", "medieval Europe", "OpenStax 12.3"]
            },
            {
              title: "Empires Prep — all seven presentations",
              topic: "All seven Empires decks by SPICE theme, for the no-notes Unit 3 exam",
              file: "lessons/empires-open-note-quiz-prep.html",
              date: "2026-12-08",
              summary: "The seven student presentations (Byzantine, Islamic Caliphates, Mongol, West African, Aztec, Inca, Song China), each by rise, reign and fall and the five SPICE themes, with \"check this\" notes where a deck missed one of his must-haves, two side-by-side tables, and 30 practice questions to do from memory.",
              tags: ["exam prep", "empires", "SPICE"]
            }
          ]
        },
        {
          range: "Oct 19 – Oct 26",
          theme: "Unit 2 Exam review · Han China & Rome",
          lessons: [
            {
              title: "Unit 2 Exam — Review",
              topic: "The whole unit, built from the class notes, with Han China and Rome in full",
              file: "lessons/unit-2-exam-review.html",
              date: "2026-10-20",
              summary: "For the Unit 2 exam (expected around Mon Oct 26): a short recap of the classical era, Persia, Greece and Alexander, then Han China, the three Chinese philosophies (with a practice scenario), and Rome from Republic to fall. Includes Mr. Angelopulos's 12-question Rome vs. Han comparison as a table, the intro-paragraph method modeled on the fall of the Han, and 20 self-check questions.",
              tags: ["test prep", "unit 2", "han china", "rome"],
              materials: [
                { kind: "lesson", label: "Unit 2 exam review", file: "lessons/unit-2-exam-review.html" },
                { kind: "lesson", label: "Make your one-page notes", file: "lessons/unit-2-one-page-notes.html" },
                { kind: "lesson", label: "Textbook part: 8.2 + 9.2 study guide", file: "lessons/unit-2-reading-americas-africa-study-quiz.html" }
              ]
            }
          ]
        },
        {
          range: "Sep 28 – Oct 9",
          theme: "Ch. 6 · Ancient Greece",
          lessons: [
            {
              title: "Classical Civ, Persia & Greece — Quiz Review",
              topic: "For Friday's quiz, built from the class notes and work",
              file: "lessons/classical-persia-greece-quiz-review.html",
              date: "2026-10-08",
              summary: "For the Friday Oct 9 quiz: the unit in four blocks (the classical era big picture, Persia under Cyrus and Darius, Ancient Greece from the polis to the Peloponnesian War, and Alexander), built from Mr. Angelopulos's notes, the Herodotus analysis and the class presentations. Then 18 self-check questions with click-to-reveal answers. Pair it with his Blooket review.",
              tags: ["quiz prep", "persia", "ancient greece"]
            },
            {
              title: "Unit 2 Reading — OpenStax 8.2 (Americas) + 9.2 (Africa)",
              topic: "The two sections Mr. Angelopulos said will be on the Unit 2 test",
              file: "lessons/unit-2-reading-americas-africa-study-quiz.html",
              date: "2026-10-04",
              summary: "Study guide for the assigned reading: the Olmec 'mother culture', Teotihuacán and the Maya city-states, Chavín and the Andes, the mound builders, then farming, iron and the Bantu migrations in Africa, with an easy-mix-ups list. Then 18 OpenStax review questions with click-to-reveal answers.",
              tags: ["study guide", "practice quiz", "unit 2 test"],
              materials: [
                { kind: "lesson", label: "Study guide + practice quiz", file: "lessons/unit-2-reading-americas-africa-study-quiz.html" },
                { kind: "link", label: "Textbook: 8.2 Early Cultures in the Americas", url: "https://openstax.org/books/world-history-volume-1/pages/8-2-early-cultures-and-civilizations-in-the-americas" },
                { kind: "link", label: "Textbook: 9.2 Farming and the Bantu Migrations", url: "https://openstax.org/books/world-history-volume-1/pages/9-2-the-emergence-of-farming-and-the-bantu-migrations" }
              ]
            },
            {
              title: "Ancient Greece — Choose Your Own Adventure Starter",
              topic: "A head start on all 11 topics: what each is, questions to chase, words to search",
              file: "lessons/ancient-greece-starter.html",
              date: "2026-10-04",
              summary: "For the Choose Your Own Adventure chart: a Greek timeline, then a card per topic (city-states, Olympics, philosophy, the Persian Wars, myth, architecture, theater, science and math, medicine, Alexander, epic heroes) with the basics, questions to research, and search terms. Marks which topics are in the textbook (OpenStax 6.2/6.3). Tick your three picks.",
              tags: ["assignment help", "ancient greece", "ch. 6"]
            }
          ]
        },
        {
          range: "Sep 21 – Sep 25",
          theme: "Unit 1 Test review",
          lessons: [
            {
              title: "Unit 1 Test — Review",
              topic: "The whole unit in one place, for the in-class test Tuesday",
              file: "lessons/unit-1-test-review.html",
              date: "2026-09-20",
              summary: "For the in-class Unit 1 test Tuesday: the unit in four blocks (how historians think, human origins & migration, the Agricultural Revolution, the first civilizations & how rulers and law codes used power), then 13 self-check questions with click-to-reveal model answers, plus links to the full lessons for each part.",
              tags: ["test prep", "unit 1", "review"]
            }
          ]
        },
        {
          range: "Sep 14 – Sep 18",
          theme: "Ch. 3 · Early Civilizations → Belief Systems",
          lessons: [
            {
              title: "Hammurabi's Code — Order, Kingship & the Gods",
              topic: "What the law code was for, and why a king said his power came from the gods",
              file: "lessons/hammurabi-law-kingship-gods.html",
              date: "2026-09-14",
              summary: "For the Belief Systems thread: the Code's real purpose (a stable, orderly society), how punishment differed by social class, and Hammurabi's claim that Marduk and the gods gave him the law — the religion-and-government link — plus a 5-question self-check.",
              tags: ["belief systems", "mesopotamia", "study guide"]
            },
            {
              title: "Early Civilizations & Urban Societies — Study Guide & Practice Quiz",
              topic: "Mesopotamia, Egypt & the Indus Valley — plus Hammurabi, Shang China, and the Olmec & Chavín",
              file: "lessons/ch03-early-civilizations-study-quiz.html",
              date: "2026-09-12",
              summary: "What makes a 'civilization,' then Sumer & the first empire, Egypt's pharaohs, and the Indus cities — now extended to Hammurabi's law code, Shang China (oracle bones), and the Americas' Olmec & Chavín, with compare tables and a 25-question quiz (click-to-reveal answers).",
              tags: ["study guide", "practice quiz"],
              materials: [
                { kind: "lesson", label: "Study guide + practice quiz", file: "lessons/ch03-early-civilizations-study-quiz.html" },
                { kind: "link", label: "Class: First Civilizations notes (slides)", url: "https://docs.google.com/presentation/d/1zjUHpZa47P0AoXCpFyZNFjG5Oc3_Peh5Y-2G0UU3mbU/" },
                { kind: "link", label: "Class: Daily slides — the running class deck", url: "https://docs.google.com/presentation/d/1xwwDRYKpPQ0cdo8ZWSX5k72opJkU3DhrrJKyLT7n8IQ/" }
              ]
            }
          ]
        },
        {
          range: "Aug 31 – Sep 4",
          theme: "Ch. 2 · Early Humans",
          lessons: [
            {
              title: "Early Humans — Study Guide & Practice Quiz",
              topic: "Evolution, migration, Paleolithic life, the Neolithic Revolution",
              file: "lessons/early-humans-study-quiz.html",
              date: "2026-08-31",
              summary: "The ancestor timeline, why humans moved, hunter-gatherer life, and the farming trade-off — then a 20-question quiz with click-to-reveal answers.",
              tags: ["study guide", "practice quiz"]
            }
          ]
        },
        {
          range: "Aug 31 – Sep 4",
          theme: "Ch. 1 · Understanding the Past",
          lessons: [
            {
              title: "Understanding the Past — Study Guide & Practice Quiz",
              topic: "How historians work: sources, causation, interpretation",
              file: "lessons/understanding-the-past-study-quiz.html",
              date: "2026-08-31",
              summary: "Primary vs. secondary sources, levels of causation, and how interpretation works — then a 20-question quiz with click-to-reveal answers.",
              tags: ["study guide", "practice quiz"]
            }
          ]
        }
      ]
    },
    {
      id: "human-anatomy",
      name: "Human Anatomy",
      accent: "#b5445a",
      blurb: "How the body is built and how it keeps itself in balance — structures, tissues, and the feedback loops that run the show.",
      weeks: [
        {
          range: "Dec 14 – Dec 18",
          theme: "Unit 5 · Nervous System exam",
          lessons: [
            {
              title: "Unit 5 Exam Prep — the Nervous System",
              topic: "Every bullet on Mrs. Kalec's Unit 5 Exam Review, from neurons and neurotransmitters to the brain, glial cells and disorders",
              file: "lessons/hap-unit-5-nervous-system-exam-prep.html",
              date: "2026-12-08",
              summary: "For the Nervous System Exam on Wed 12/16. Her 23 review bullets mapped to the page, then the big picture, neurons, impulses and neurotransmission, neurotransmitters and drugs, pain, reflexes, the brain, glial cells and disorders. Tap-in-order drills and a practice quiz. New Dec 15, from her Hyperdoc's sources: sympathetic vs. parasympathetic, how the body interprets pain, and all 12 cranial nerves with their jobs. For Lab 19 and concussion symptoms, it points you to your own work. Built only from Mrs. Kalec's own and assigned materials.",
              tags: ["exam prep", "practice quiz", "interactive"],
              materials: [
                { kind: "lesson", label: "Exam prep + practice quiz", file: "lessons/hap-unit-5-nervous-system-exam-prep.html" },
                { kind: "link", label: "Mrs. Kalec's Unit 5 Exam Review", url: "https://docs.google.com/document/d/134wKzPrmOB-TGwInGFGy1V-2UAABHk7Y3OKNnMLk55I/" }
              ]
            }
          ]
        },
        {
          range: "Nov 16 – Nov 20",
          theme: "Unit 4 · Muscular System exam",
          lessons: [
            {
              title: "Unit 4 Exam Prep — the 6 FRQs & Practice Quiz",
              topic: "All six free-response questions on Mrs. Kalec's Unit 4 Exam Review, plus every multiple-choice topic on it",
              file: "lessons/hap-unit-4-muscular-exam-prep.html",
              date: "2026-11-14",
              summary: "For the Muscular System Exam on Mon 11/16: 2 of the 6 FRQs are picked at random, so all six are here, each with a checklist of what a full answer includes. Tap-in-order drills for the contraction sequence, a muscle-types table, the four disorders side by side, rigor mortis, and a 46-question practice quiz. Built only from Mrs. Kalec's slides, exam review and Exam Study Helper app.",
              tags: ["exam prep", "FRQ", "practice quiz", "interactive"],
              materials: [
                { kind: "lesson", label: "FRQs + practice quiz", file: "lessons/hap-unit-4-muscular-exam-prep.html" },
                { kind: "link", label: "Mrs. Kalec's Unit 4 Exam Review", url: "https://docs.google.com/document/d/1C6816owaQ3MKzed9k_1wKszZkI87TZ8gGJQSLs3aNAs/" },
                { kind: "link", label: "Mrs. Kalec's Exam Study Helper app", url: "https://sites.google.com/jeffcoschools.us/muscularsystemexamprep/full-page-embed" }
              ]
            }
          ]
        },
        {
          range: "Nov 9 – Nov 13",
          theme: "Unit 4 · Muscular System",
          lessons: [
            {
              title: "Body Muscle Flashcards",
              topic: "The 15 muscles on Mrs. Kalec's Body Muscles list: where each one is and what it does",
              file: "lessons/hap-body-muscle-flashcards.html",
              date: "2026-11-10",
              summary: "39 cards for the Body Muscles Quiz on Wed 11/11. Where each muscle is and its job, name-it drills, muscles by body region, and the big picture. Mark the ones you miss and drill just those.",
              tags: ["quiz prep", "flashcards", "muscles"],
              materials: [
                { kind: "practice", label: "Flashcards", file: "lessons/hap-body-muscle-flashcards.html" },
                { kind: "link", label: "Mrs. Kalec's Naming Muscles List", url: "https://docs.google.com/document/d/1RBU_UQp_RYoNCC5Fbmi1oCjJGLQj3ATdAJftzk14fx0/" },
                { kind: "link", label: "Great Muscle Resource (Innerbody)", url: "https://www.innerbody.com/image/musfov.html" }
              ]
            }
          ]
        },
        {
          range: "Nov 2 – Nov 6",
          theme: "Unit 4 · Muscular System",
          lessons: [
            {
              title: "Head & Neck Muscle Flashcards",
              topic: "The 10 muscles on Mrs. Kalec's Facial Muscles list: where each one is and what it does",
              file: "lessons/hap-head-neck-muscle-flashcards.html",
              date: "2026-11-03",
              summary: "42 cards for the Head & Neck Muscle Quiz on Wed 11/4. Where each muscle is and its job, name-it drills, the big picture, and the Innerbody head and neck list. Mark the ones you miss and drill just those.",
              tags: ["quiz prep", "flashcards", "muscles"],
              materials: [
                { kind: "practice", label: "Flashcards", file: "lessons/hap-head-neck-muscle-flashcards.html" },
                { kind: "link", label: "Mrs. Kalec's Naming Muscles List", url: "https://docs.google.com/document/d/1RBU_UQp_RYoNCC5Fbmi1oCjJGLQj3ATdAJftzk14fx0/" },
                { kind: "link", label: "Great Muscle Resource (Innerbody)", url: "https://www.innerbody.com/image/musfov.html" }
              ]
            }
          ]
        },
        {
          range: "Sep 28 – Oct 2",
          theme: "Unit 3 · Skeletal System",
          lessons: [
            {
              title: "Unit 3 Exam Prep — Study Guide & Practice Quiz",
              topic: "Every Unit 3 review bullet: bones by region, bone tissue & types, the long bone, bone cells, joints, the 5 functions, growth & maintenance, fracture healing, fractures & disorders",
              file: "lessons/hap-unit-3-skeletal-study-quiz.html",
              date: "2026-10-02",
              summary: "The whole Unit 3 review sheet on one page, in order. Tap-to-highlight long-bone diagram, a compare table for every joint type with try-it examples, the 4 healing stages on a timeline, x-ray-style drawings of each fracture pattern with a name-that-fracture drill (the exam has a practical), and the six disorders side by side. Ends with a 47-question practice quiz. Built only from Mrs. Kalec's slides, exam review and Bone Diagram. Skeletal exam Wed Oct 21.",
              tags: ["exam prep", "study guide", "practice quiz", "interactive"],
              materials: [
                { kind: "lesson", label: "Study guide + practice quiz", file: "lessons/hap-unit-3-skeletal-study-quiz.html" },
                { kind: "practice", label: "Flashcards", file: "lessons/hap-unit-3-flashcards.html" },
                { kind: "practice", label: "Name That Bone (practical drill)", file: "lessons/hap-name-that-bone.html" },
                { kind: "link", label: "Mrs. Kalec's exam review", url: "https://docs.google.com/document/d/1hF61o4r7E6ihwxqsB-x_1Y-gbPT4mXQNNwjJvQHYFSw/" },
                { kind: "link", label: "Class: Skeletal System notes (slides)", url: "https://docs.google.com/presentation/d/1In1l4_vVA-QaCy_sOHq5Ky8JHbZdVQjGhsc9uJXWyeo/" }
              ]
            }
          ]
        },
        {
          range: "Sep 21 – Sep 25",
          theme: "Unit 2 · Integumentary System",
          lessons: [
            {
              title: "Unit 2 Exam Prep — Study Guide & Practice Quiz",
              topic: "Every Unit 2 review bullet: skin structure, functions & glands, homeostasis, burns, skin disorders, skin cancer & ABCDE, tattoos",
              file: "lessons/hap-unit-2-integumentary-study-quiz.html",
              date: "2026-09-25",
              summary: "The whole Unit 2 review sheet on one page, in order — quick recaps with links for layers, fingerprints and burns; full sections on gland types, temperature control, the four epidermal cells, scabies / candidiasis / psoriasis / vitiligo, skin cancer and ABCDE (with pictures), and why tattoos last. Ends with a 31-question practice quiz. Exam Tue Sep 29.",
              tags: ["exam prep", "study guide", "practice quiz"],
              materials: [
                { kind: "lesson", label: "Study guide + practice quiz", file: "lessons/hap-unit-2-integumentary-study-quiz.html" },
                { kind: "link", label: "Mrs. Kalec's exam review", url: "https://docs.google.com/document/d/102JL-pHa4IuLgsjeRuCNcpBOxyp9WrmtQr6W3GfnbuM/" },
                { kind: "link", label: "Class: Integumentary System notes (slides)", url: "https://docs.google.com/presentation/d/1ErS-CL_g6taB8OuPBTb9NtQDA7Hoo3PQUC8P9kxW8hQ/" }
              ]
            },
            {
              title: "Burns: How Deep, and Why It Matters",
              topic: "The 4 types of burns, what each destroys, how each heals — and burn shock, infection & skin grafts",
              file: "lessons/hap-burns.html",
              date: "2026-09-25",
              summary: "Tap through 1st to 4th degree on a skin cross-section to see how deep each burn reaches, then why a big burn is a whole-body emergency (fluid loss and shock, infection, hypermetabolism, bedsores), how a skin graft takes, and what scar tissue can’t do. Supports the Burn Victim Case Study; 9-question self-check.",
              tags: ["integumentary", "burns", "interactive", "exam prep"],
              materials: [
                { kind: "lesson", label: "Interactive lesson", file: "lessons/hap-burns.html" }
              ]
            },
            {
              title: "Fingerprints: Arches, Loops & Whorls",
              topic: "Where ridges come from, the 3 pattern types, and the ridge characteristics (minutiae) that make a print unique",
              file: "lessons/hap-fingerprints.html",
              date: "2026-09-25",
              summary: "How dermal papillae build friction ridges, the three pattern types with the count-the-deltas trick, a name-that-pattern drill, and a picture guide to ridge characteristics (fork, dot, lake, hook, delta, core). Tips for the Fingerprint Identification lab; 7-question self-check.",
              tags: ["integumentary", "fingerprints", "interactive", "exam prep"],
              materials: [
                { kind: "lesson", label: "Interactive lesson", file: "lessons/hap-fingerprints.html" }
              ]
            }
          ]
        },
        {
          range: "Sep 14 – Sep 18",
          theme: "Unit 2 · Integumentary System",
          lessons: [
            {
              title: "The Layers of Skin",
              topic: "Epidermis, dermis & hypodermis — plus the five epidermal strata",
              file: "lessons/integumentary-skin-layers.html",
              date: "2026-09-14",
              summary: "Tap a cross-section to explore each skin layer, then see the five epidermal strata drawn as a stack and ride the 'cell escalator' up through them — with a mnemonic and a self-check. Plus a worked castle-metaphor companion for the Epidermis Metaphor assignment.",
              tags: ["integumentary", "skin", "interactive"],
              materials: [
                { kind: "lesson", label: "Interactive lesson", file: "lessons/integumentary-skin-layers.html" },
                { kind: "lesson", label: "Epidermis metaphor: the castle", file: "lessons/hap-epidermis-castle-metaphor.html" },
                { kind: "link", label: "Class: Integumentary System notes (slides)", url: "https://docs.google.com/presentation/d/1ErS-CL_g6taB8OuPBTb9NtQDA7Hoo3PQUC8P9kxW8hQ/" }
              ]
            }
          ]
        },
        {
          range: "Sep 7 – Sep 11",
          theme: "Unit 1 · Intro & Tissues",
          lessons: [
            {
              title: "Unit 1 Exam Prep — Study Guide & Practice Quiz",
              topic: "Anatomy vs. physiology, homeostasis & feedback, directional terms, cells, the four tissues",
              file: "lessons/hap-unit-1-intro-tissues-study-quiz.html",
              date: "2026-09-07",
              summary: "Everything on the Unit 1 review sheet in one page — the big ideas explained plainly, the common traps, then a 28-question quiz with click-to-reveal answers (including the directional-terms drill from class).",
              tags: ["exam prep", "study guide", "practice quiz"],
              materials: [
                { kind: "lesson", label: "Study guide + practice quiz", file: "lessons/hap-unit-1-intro-tissues-study-quiz.html" },
                { kind: "practice", label: "Flashcards", file: "lessons/hap-unit-1-flashcards.html" },
                { kind: "link", label: "Class slides (opens in Google)", url: "https://docs.google.com/presentation/d/16BiH9YlzvMtYfgOBeMjjxFQO1n1g1IslkwMUuIwOxBE/" },
                { kind: "link", label: "Mrs. Kalec's exam review", url: "https://docs.google.com/document/d/1VbZ3psGS1S5t801TrilsQqm_CreC99YOYIF_HmIpjts/" }
              ]
            },
            {
              title: "Tissue Box Project — Guide",
              topic: "The rubric decoded, where everything is in the slides, and a finish-line check",
              file: "lessons/hap-tissue-box-project-guide.html",
              date: "2026-09-07",
              summary: "Due Wednesday 8am. What each rubric row actually asks for (structures vs. subtypes vs. characteristics), slide numbers for every answer, picture tips, and a final check before you turn it in.",
              tags: ["project", "assignment help"],
              materials: [
                { kind: "lesson", label: "Project guide", file: "lessons/hap-tissue-box-project-guide.html" },
                { kind: "link", label: "The assignment in Classroom", url: "https://classroom.google.com/c/ODcyMDk2OTg5Nzk4/a/ODcyNDkzNTE5NzUz/details" },
                { kind: "link", label: "Class slides (opens in Google)", url: "https://docs.google.com/presentation/d/16BiH9YlzvMtYfgOBeMjjxFQO1n1g1IslkwMUuIwOxBE/" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ap-english",
      name: "AP English",
      accent: "#2f6fa8",
      blurb: "Reading like a writer — what an author is doing, how they're doing it, and how to say so on paper.",
      weeks: [
        {
          range: "Nov 16 – Nov 20",
          theme: "Arguments of definition",
          lessons: [
            {
              title: "Into the parlor with Sontag — a method guide",
              topic: "From the reading to the paragraphs: six margin tags, her claims as a chain, a three-line response list, then the writing",
              file: "lessons/sontag-beauty-method-guide.html",
              date: "2026-11-15",
              summary: "For Monday 11/16: how to read Sontag through Mr. Evans's two lenses (exigence, audience, purpose and F, O, E) and turn your notes into a series of paragraphs that answer his two \"has it's\". Every step is modeled on a made-up essay about a different word, so your reading and your paragraphs stay yours. Ends with a before-you-reply check and how the same F, O, E carry into Friday's \"Define ___\" essay.",
              tags: ["assignment help", "argument of definition", "F O E", "rhetorical situation"],
              materials: [
                { kind: "lesson", label: "Sontag method guide", file: "lessons/sontag-beauty-method-guide.html" },
                { kind: "link", label: "Reading: A Woman's Beauty (Sontag)", url: "https://docs.google.com/document/d/1Q1EVJQ3hdM_xKVEDzLs-607aRzLKPb7ZLit_cJMaC-I/" }
              ]
            }
          ]
        },
        {
          range: "Oct 12 – Oct 16",
          theme: "Position Paper #1 final",
          lessons: [
            {
              title: "MLA format, Mr. Evans's way",
              topic: "Header, heading, title, font and spacing, citing sources without a Works Cited, and ethos in blue",
              file: "lessons/mla-format-guide.html",
              date: "2026-10-15",
              summary: "A class reference for every paper: what page 1 should look like, each piece explained (header with last name and page number, the four-line heading, the day Month year date, a title that names your paper), six steps to set it up in Google Docs, and how to introduce a source in your own sentence since this class doesn't use a Works Cited page. Then how to mark ethos in blue on position papers: what counts as ethos, a made-up paragraph with its blue parts explained, and the 'As a teenager…' trap. Ends with a before-you-send checklist that remembers your ticks.",
              tags: ["class reference", "MLA", "formatting", "position paper"],
              materials: [
                { kind: "lesson", label: "MLA format guide", file: "lessons/mla-format-guide.html" },
                { kind: "link", label: "Mr. Evans's MLA Template", url: "https://docs.google.com/document/d/1Ar1rP2aXwg_L6VtEJ6EpTLtZhxjm9IugQLqM9U3nG7c/" }
              ]
            }
          ]
        },
        {
          range: "Sep 28 – Oct 2",
          theme: "Position Paper #1 build-up",
          lessons: [
            {
              title: "Position Paper #1 — Nation of Wimps?",
              topic: "Take a position on Marano's claim: find it, frame it, draft it (draft talk Oct 8, final Oct 15)",
              file: "lessons/position-paper-1-guide.html",
              date: "2026-09-30",
              summary: "Your guide for the first full position paper. Marano's claim split into three causes and one effect, defining 'wimp', sliders to place yourself on each part, your source shelf (now with Greenfeld and Coddling), the position move modeled on a made-up twin, Mr. Evans's 'AI is making us ___' blank worked through (the word you pick is your position), a working-thesis builder, and a framework builder for Thursday's Constitution talk that you can copy and bring. Then a suggested shape for the Oct 7 draft. Your position and your answers stay yours and stay in your browser.",
              tags: ["assignment help", "position paper", "argument", "synthesis"],
              materials: [
                { kind: "lesson", label: "Position Paper guide", file: "lessons/position-paper-1-guide.html" },
                { kind: "link", label: "Reading: The Coddling of the American Mind", url: "https://docs.google.com/document/d/1UsUeDEGbFIf9oX9xA1p9eLkfJPYzSE3PFjKWYB4GOb0/" },
                { kind: "link", label: "Reading: A Nation of Wimps (Marano)", url: "http://www.psychologytoday.com/articles/200411/nation-wimps" }
              ]
            }
          ]
        },
        {
          range: "Sep 21 – Sep 25",
          theme: "Synthesis capstone → reading in a digital age",
          lessons: [
            {
              title: "Is Google Making Us Stupid? — an annotation guide",
              topic: "Annotate Carr's ¶1–18 to the rubric: the rhetorical situation + the appeals (ethos & pathos)",
              file: "lessons/carr-annotation-guide.html",
              date: "2026-09-22",
              summary: "For Tuesday's Carr annotation. Annotation as choice + purpose (not highlighting), the rhetorical-situation wheel, and the appeals written as 'appeals to ___ by ___ in order to ___'. Ethos and pathos worked in depth on a made-up parallel passage, then tap-to-reveal method hints on Carr's real ¶1–18 — the kind of appeal to look for, never the filled-in note. Know 'implication' cold. Your annotations stay yours; the essay is link-only.",
              tags: ["assignment help", "rhetorical analysis", "annotation", "ethos & pathos"],
              materials: [
                { kind: "lesson", label: "Annotation guide", file: "lessons/carr-annotation-guide.html" }
              ]
            },
            {
              title: "Failure Synthesis — a method guide",
              topic: "Argue YOUR position on Ryan Leak's claim about failure — synthesizing Fratto, Gladwell & Whitehead",
              file: "lessons/failure-synthesis-method-guide.html",
              date: "2026-09-21",
              summary: "For Monday's Failure Synthesis reply — the capstone of the whole failure unit. The prompt decoded (not agree/disagree), Path 1 vs Path 2, each source's position in one line, the synthesis move modeled on a made-up parallel example, a They Say / I Say sentence builder, the thesis-point reminder, and a check before you reply to Mr. Evans's email. Your Leak, Fratto, Gladwell & Whitehead paragraphs stay yours.",
              tags: ["assignment help", "synthesis", "failure"]
            }
          ]
        },
        {
          range: "Sep 14 – Sep 18",
          theme: "Synthesis & rhetorical analysis",
          lessons: [
            {
              title: "The Loser Edit — a method guide",
              topic: "The 'have a view, don't summarize' method — synthesis + rhetorical analysis for the Whitehead essay",
              file: "lessons/loser-edit-method-guide.html",
              date: "2026-09-14",
              summary: "For Tuesday's Loser Edit paragraphs. The one rule (a view, not a summary), the synthesis move modeled on a parallel made-up example, the rhetorical-analysis formula with a build-it box, and a check before you reply to Mr. Evans's email. Your Whitehead & Twenge paragraphs stay yours.",
              tags: ["assignment help", "synthesis", "rhetorical analysis"],
              materials: [
                { kind: "lesson", label: "Method guide", file: "lessons/loser-edit-method-guide.html" },
                { kind: "link", label: "The smartphone article — Twenge (opens in Google)", url: "https://docs.google.com/document/d/16CGhArEF1lb9_qwDiq0h4-DFLilRN4uBjoeaKdscq3M/" }
              ]
            }
          ]
        },
        {
          range: "Always on",
          theme: "The Toolkit — skills & how the class works",
          lessons: [
            {
              title: "Form Is a Choice",
              topic: "Classifying a text (memoir vs argument…) and finding its central claim",
              file: "lessons/form-is-a-choice.html",
              date: "2026-09-20",
              summary: "For any 'is this X or Y, and what's the claim?' question. The key idea — form is a choice, not a category (a memoir can BE an argument) — plus the 3-move answer pattern (classify + because + 'in order to'), the Rogerian 'While…; However' scaffold, a worked example on a made-up text, and how to find an unstated central claim. Pairs with the Loser Edit device guide.",
              tags: ["toolkit", "rhetorical analysis", "central claim"]
            },
            {
              title: "How Mr. Evans's assignments work",
              topic: "The five-move pattern behind every one of his homework emails — read it once, it helps every time",
              file: "lessons/how-mr-e-assignments-work.html",
              date: "2026-09-14",
              summary: "His emails all follow the same shape: the conversation continues, a tool check, 'developed not summary,' the lettered task, then reflect. What each move is doing (with his own quotes), the signals to watch for, and a playbook that works for any of his assignments.",
              tags: ["toolkit", "how his class works"]
            },
            {
              title: "TERMS Library",
              topic: "The class's rhetorical vocabulary, in one searchable place",
              file: "lessons/ap-lang-terms-library.html",
              date: "2026-09-10",
              summary: "Every term Mr. Evans uses — his framework (argument continuum, voice-not-opinion, Path 1 vs Path 2, sophistication, the thesis point), the rhetorical terms (exigence, ethos/pathos/logos, synthesis, juxtaposition, central claim, cause & effect, correlation vs. causation), and his stems & moves ('in order to', annotation, to what extent) — each with a plain meaning and how it shows up in class. Search it; it grows as the class does.",
              tags: ["toolkit", "vocabulary"]
            },
            {
              title: "Rhetorical Précis — the 4-sentence formula",
              topic: "A reusable way to set up any source cleanly — the four sentences, with a worked example",
              file: "lessons/english-rhetorical-precis-guide.html",
              date: "2026-09-07",
              summary: "Each of the four sentences decoded (claim, support, purpose, audience) with sentence frames and a verb bank, plus a full worked example — a reusable method for introducing any reading, not just one assignment.",
              tags: ["toolkit", "rhetorical précis"],
              materials: [
                { kind: "lesson", label: "Précis method", file: "lessons/english-rhetorical-precis-guide.html" }
              ]
            }
          ]
        },
        {
          range: "Grows all semester",
          theme: "The Library of sources",
          lessons: [
            {
              title: "Your Library of Sources",
              topic: "Every voice you've studied — what each argues and how to use it in synthesis",
              file: "lessons/library-of-sources.html",
              date: "2026-09-14",
              summary: "The shelf Mr. Evans keeps telling you to build. Search or browse every reading by thread (Your Generation, Failure & the Arena, Education) — each with its core claim and a 'use it for' line, so when a prompt says 'bring in another reading' you have somewhere to reach. Grows as the class reads more.",
              tags: ["library", "synthesis", "sources"]
            }
          ]
        }
      ]
    },
    {
      id: "ap-psychology",
      name: "AP Psychology",
      accent: "#6d5ab5",
      blurb: "Why people think and act the way they do — the approaches, the research methods, and the big ideas behind them.",
      weeks: [
        {
          range: "Dec 7 – Dec 11",
          theme: "Unit 3 · Development",
          lessons: [
            {
              title: "Development Test Prep",
              topic: "Every term on Mrs. Aschwanden's Development vocab checklist, plus a practice quiz",
              file: "lessons/development-test-prep.html",
              date: "2026-12-09",
              summary: "For the Fri Dec 11 test. Built on her study guide, vocab checklist and slides: themes and research methods, prenatal and infant development, puberty to old age, sex and gender, Piaget's stages, Vygotsky, language, Bronfenbrenner, parenting styles, temperament and attachment, Erikson's eight stages, and adolescent identity. Then 20 practice questions, click to reveal.",
              tags: ["test prep", "development", "piaget", "erikson"]
            }
          ]
        },
        {
          range: "Nov 16 – Nov 20",
          theme: "Unit 2 · Cognition",
          lessons: [
            {
              title: "Cognition Test Prep",
              topic: "Every term on Mrs. Aschwanden's Cognition study guide, plus a practice quiz",
              file: "lessons/cognition-test-prep.html",
              date: "2026-11-18",
              summary: "Built on her study guide, slides and practice sets: perception and attention, thinking and problem solving, memory systems, encoding, retrieval and forgetting, intelligence and testing, with side-by-side tables of the terms people mix up. AAQ statistics with her answer frame. Then a practice quiz with new scenarios, filter by topic, click to reveal.",
              tags: ["test prep", "cognition", "memory", "intelligence"]
            }
          ]
        },
        {
          range: "Oct 5 – Oct 9",
          theme: "Topics 1.6 + 2.1 · Sensation & Perception",
          lessons: [
            {
              title: "Sensation & Perception",
              topic: "For the AMSCO 1.6 + 2.1 reading (pp. 208–228, 245–257)",
              file: "lessons/sensation-perception.html",
              date: "2026-10-04",
              summary: "Thresholds and Weber's law (with a slider), a tap-through signal-detection grid, the path of light and the path of sound step by step, color vision with a live afterimage test, hearing theories, smell, taste, touch and pain, then perception: top-down vs. bottom-up, Gestalt, attention, depth cues, constancy and motion. 16 scenario self-check questions.",
              tags: ["topic 1.6", "topic 2.1", "interactive"]
            }
          ]
        },
        {
          range: "Sep 21 – Sep 25",
          theme: "Topic 1.3 · The Neuron & Neural Firing",
          lessons: [
            {
              title: "The Neuron & Neural Firing",
              topic: "Topic 1.3 — for Monday's quiz",
              file: "lessons/neuron-neural-firing.html",
              date: "2026-09-20",
              summary: "For the Monday 1.3 quiz. Tap-to-explore neuron diagram (dendrites → soma → axon → terminals), the neural-firing sequence in order (resting potential → threshold → action potential → all-or-nothing → reuptake), the neurotransmitter chart with function + malfunction (dopamine/Parkinson's, ACh/Alzheimer's, GABA, glutamate…), agonist vs antagonist, and a quick self-check.",
              tags: ["topic 1.3", "biology", "interactive"]
            }
          ]
        },
        {
          range: "Sep 14 – Sep 18",
          theme: "Unit 1 · Research Methods & Statistics",
          lessons: [
            {
              title: "Statistics, Made Intuitive",
              topic: "Central tendency, spread, the normal curve & correlation",
              file: "lessons/research-methods-statistics.html",
              date: "2026-09-10",
              summary: "For the Unit 1 test. Drag data points and watch the mean/median/SD move (and see an outlier drag the mean), the 68–95–99.7 normal curve, skew, a correlation slider with a live scatterplot, and why correlation isn't causation — then a 6-question self-check.",
              tags: ["research methods", "statistics", "test prep"],
              materials: [
                { kind: "lesson", label: "Interactive lesson", file: "lessons/research-methods-statistics.html" },
                { kind: "link", label: "Class: Research Methods study guide (slides)", url: "https://docs.google.com/presentation/d/1oNTs3M5kA-1Mj9P7En_OzxwKF61PjA8KS4Xh7No0b2o/" },
                { kind: "link", label: "Class: Research Methods in Psychology, Unit 0 (slides)", url: "https://docs.google.com/presentation/d/1vr12A7S_1sQdSy1cbGFGW0O2I53fi9hQYRDW0zGhMHk/" },
                { kind: "link", label: "Class: Practice test — Research Methods (slides)", url: "https://docs.google.com/presentation/d/1ZrzKAiROmLYjQYFwzsv5bVdiG7-s0bXzu3AB0Rab3es/" },
                { kind: "link", label: "Video: Unit 0 full review — everything you need (35m)", url: "https://www.youtube.com/watch?v=P2o6rQgoZzY" },
                { kind: "link", label: "Video: Research methods & design — Topic 2 (18m)", url: "https://www.youtube.com/watch?v=GjthAOIJuJg" },
                { kind: "link", label: "Video: Psychological perspectives — Topic 1A (8m)", url: "https://www.youtube.com/watch?v=fbfhRKENScw" },
                { kind: "link", label: "Video: Cognitive biases & culture — Topic 1B (9m)", url: "https://www.youtube.com/watch?v=sUAGsWEA8TQ" },
                { kind: "link", label: "Quizlet flashcards (AP Psych 26/27)", url: "https://quizlet.com/join/EGfSAhshw?i=49t07x&x=1bqt" }
              ]
            }
          ]
        },
        {
          range: "Always on",
          theme: "The Toolkit — free-response skills",
          lessons: [
            {
              title: "How to Nail an AAQ",
              topic: "The Article Analysis Question — the same six moves every time",
              file: "lessons/how-to-nail-an-aaq.html",
              date: "2026-09-20",
              summary: "The reusable method for every AAQ: what it is, the one rule that wins each part (apply, don't just define), and parts A–F walked one at a time (research method, operational definition, interpreting a result, ethics, generalizability, support/refute a claim) — each with how to nail it, the trap, and a worked answer on a made-up study. Grounded in the AP 2025 scoring guidelines.",
              tags: ["toolkit", "AAQ", "free response"]
            }
          ]
        }
      ]
    },
    {
      id: "ap-french",
      name: "French",
      accent: "#0d8f86",
      blurb: "Grammar that actually sticks — build the conjugations, watch the endings agree, and get a feel for which tense to use when.",
      weeks: [
        {
          range: "Nov 30 – Dec 4",
          theme: "Le cinéma · Chapitre 9 vocabulaire",
          lessons: [
            {
              title: "Le cinéma — vocab quiz prep",
              topic: "M. Keirns's \"Notes - cinéma\" sheet as flashcards and practice, for the Friday 12/4 quiz",
              file: "lessons/cinema-vocab-quiz-prep.html",
              date: "2026-11-30",
              summary: "Every word and phrase on the Chapitre 9 Vocabulaire 1 notes sheet: kinds of films and books, opinions (good, so-so, bad), and how to ask and say what a movie is about. Flashcards both ways (French → English and English → French) with a review-only drill, then 16 say-it-in-French practice items with hidden answers.",
              tags: ["vocabulaire", "cinéma", "quiz prep", "flashcards"]
            }
          ]
        },
        {
          range: "Sep 21 – Sep 25",
          theme: "L'imparfait",
          lessons: [
            {
              title: "L'imparfait",
              topic: "The 'was happening / used to happen' past — and imparfait vs passé composé",
              file: "lessons/imparfait.html",
              date: "2026-09-20",
              summary: "The current topic — quand j'étais petit… How to build the imparfait (nous-stem + -ais/-ait endings, être → ét-), an interactive conjugator for any verb, then the real test: imparfait (background, descriptions, 'used to') vs passé composé (one completed action), with a 'which tense?' self-check. Matches M. Keirns's notes and the souvenirs d'enfance theme.",
              tags: ["imparfait", "passé composé", "interactive"]
            }
          ]
        },
        {
          range: "Sep 14 – Sep 18",
          theme: "Passé composé · être & reflexive verbs",
          lessons: [
            {
              title: "Passé composé with être & reflexive verbs",
              topic: "When the helper is être, past-participle agreement, and reflexive verbs — plus futur proche",
              file: "lessons/passe-compose-etre-reflexive.html",
              date: "2026-09-14",
              summary: "For this week's Friday cluster. Build a passé composé and watch the ending agree with the subject, see the être-verb list (DR & MRS VANDERTRAMP), work the reflexive-verb pattern, and get quick futur-proche and imparfait-vs-passé-composé refreshers — then a 5-question self-check.",
              tags: ["passé composé", "reflexive verbs", "interactive"],
              materials: [
                { kind: "lesson", label: "Interactive lesson", file: "lessons/passe-compose-etre-reflexive.html" }
              ]
            }
          ]
        }
      ]
    }
  ]
};
