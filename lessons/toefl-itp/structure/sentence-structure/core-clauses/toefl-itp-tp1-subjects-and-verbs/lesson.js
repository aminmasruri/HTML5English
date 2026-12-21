/**
 * Interactive Subject & Verb Spotter Lab (Exercise 1)
 * Lesson: TOEFL ITP Testing Point 1 — Subjects & Verbs
 */
(function () {
  'use strict';

  if (!window.MYIN_ENGINE) return;

  const SENTENCES = [
    {
      chips: [
        { text: 'Rollerskating', role: 'S' },
        { text: 'has recently become', role: 'V' },
        { text: 'a popular means', role: 'other', why: 'That is the complement after the verb, not the subject or verb.' },
        { text: 'of transportation.', role: 'pp', why: '"of transportation" is a prepositional phrase — it can never be the subject.' }
      ],
      summary: 'Gerund subject ("Rollerskating") + present perfect verb ("has recently become").'
    },
    {
      chips: [
        { text: 'At the last minute,', role: 'pp', why: '"At the last minute" is a prepositional phrase — cross it out!' },
        { text: 'a swift kick', role: 'S' },
        { text: 'by one player', role: 'pp', why: '"by one player" is a prepositional phrase modifying "kick" — ignore it!' },
        { text: 'tied', role: 'V' },
        { text: 'the game.', role: 'other', why: '"the game" is the direct object of the verb "tied".' }
      ],
      summary: 'Ignore both prepositional phrases ("At the last minute" and "by one player"): "a swift kick" (S) + "tied" (V).'
    },
    {
      chips: [
        { text: 'Influenza,', role: 'S' },
        { text: 'a common disease,', role: 'app', why: '"a common disease" is an appositive between commas — it only renames Influenza.' },
        { text: 'has', role: 'V' },
        { text: 'no cure.', role: 'other', why: '"no cure" is the object of the verb "has".' }
      ],
      summary: 'Skip the appositive ("a common disease"): "Influenza" (S) + "has" (V).'
    },
    {
      chips: [
        { text: 'Cigars', role: 'S' },
        { text: 'from Cuba', role: 'pp', why: '"from Cuba" is a prepositional phrase — it cannot be the subject!' },
        { text: 'are', role: 'V' },
        { text: 'expensive.', role: 'other', why: '"expensive" is a predicate adjective describing Cigars.' }
      ],
      summary: 'Skip the prepositional phrase ("from Cuba"): plural "Cigars" (S) + "are" (V).'
    },
    {
      chips: [
        { text: 'Your laughing at me', role: 'S' },
        { text: 'hurt', role: 'V' },
        { text: 'my feelings.', role: 'other', why: '"my feelings" is the object receiving the action of "hurt".' }
      ],
      summary: 'Gerund phrase ("Your laughing at me") functions as a single Subject + past verb ("hurt").'
    },
    {
      chips: [
        { text: 'The letters', role: 'S' },
        { text: 'needing immediate answers', role: 'part', why: '"needing" is a present participle (V-ing without BE), so it is an adjective — NOT the main verb!' },
        { text: 'are', role: 'V' },
        { text: 'on the desk.', role: 'pp', why: '"on the desk" is a prepositional phrase showing location.' }
      ],
      summary: '"needing immediate answers" is a participial adjective; true clause = "The letters" (S) + "are" (V).'
    },
    {
      chips: [
        { text: 'The students', role: 'S' },
        { text: 'registered in this course', role: 'part', why: '"registered" is a past participle (V-ed without BE/HAVE), acting as an adjective — NOT the main verb!' },
        { text: 'are listed', role: 'V' },
        { text: 'on that sheet of paper.', role: 'pp', why: '"on that sheet of paper" is a prepositional phrase.' }
      ],
      summary: '"registered..." is an adjective modifier; "The students" (S) + passive verb "are listed" (V).'
    },
    {
      chips: [
        { text: 'The only entrance', role: 'S' },
        { text: 'to the closet', role: 'pp', why: '"to the closet" is a prepositional phrase — cross it out!' },
        { text: 'was kept', role: 'V' },
        { text: 'locked all the time.', role: 'other', why: '"locked all the time" is a participial complement after "was kept".' }
      ],
      summary: 'Ignore "to the closet": "The only entrance" (S) + passive verb "was kept" (V).'
    },
    {
      chips: [
        { text: "A country's military might", role: 'S' },
        { text: 'determines', role: 'V' },
        { text: 'its international policies.', role: 'other', why: '"its international policies" is the direct object of "determines".' }
      ],
      summary: 'Watch out: "might" here is a NOUN (= power), not a modal verb! Subject = "A country\'s military might", Verb = "determines".'
    },
    {
      chips: [
        { text: 'These', role: 'S' },
        { text: 'appear', role: 'V' },
        { text: 'to be photographs', role: 'other', why: '"to be photographs" is an infinitive complement after the main verb "appear".' },
        { text: 'of a North African village.', role: 'pp', why: '"of a North African village" is a prepositional phrase.' }
      ],
      summary: 'Pronoun subject ("These") + linking verb ("appear").'
    }
  ];

  let cleanupFns = [];

  window.MYIN_ENGINE.registerLessonModule('toefl-itp-tp1-subjects-and-verbs', {
    mount({ deck }) {
      const root = deck.querySelector('#tp1LabRoot');
      if (!root) return;

      const stage = root.querySelector('#tp1ChipStage');
      const pillsHost = root.querySelector('#tp1LabPills');
      const feedback = root.querySelector('#tp1LabFeedback');
      const counter = root.querySelector('#tp1SentCounter');
      const scoreEl = deck.querySelector('#tp1LabScore');
      const resetBtn = deck.querySelector('#tp1LabReset');
      const prevBtn = root.querySelector('#tp1LabPrev');
      const nextBtn = root.querySelector('#tp1LabNext');
      const revealBtn = root.querySelector('#tp1LabReveal');
      const modeBtns = Array.from(root.querySelectorAll('[data-tp1-mode]'));

      let idx = 0;
      let mode = 'S';
      const state = SENTENCES.map(() => ({ foundS: false, foundV: false }));

      function setFeedback(text, cls) {
        feedback.textContent = text;
        feedback.className = 'tp1-feedback' + (cls ? ' ' + cls : '');
      }

      function updateModeUI() {
        modeBtns.forEach((btn) => {
          btn.classList.toggle('active', btn.getAttribute('data-tp1-mode') === mode);
        });
      }

      function updateScore() {
        const solvedCount = state.filter((st) => st.foundS && st.foundV).length;
        if (scoreEl) scoreEl.textContent = `${solvedCount} / ${SENTENCES.length} Solved`;
      }

      function renderPills() {
        pillsHost.innerHTML = '';
        SENTENCES.forEach((_, i) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'tp1-pill' + (i === idx ? ' current' : '') + (state[i].foundS && state[i].foundV ? ' solved' : '');
          b.textContent = String(i + 1);
          b.setAttribute('aria-label', `Sentence ${i + 1}`);
          b.addEventListener('click', () => {
            idx = i;
            mode = state[idx].foundS && !state[idx].foundV ? 'V' : 'S';
            updateModeUI();
            render();
          });
          pillsHost.appendChild(b);
        });
      }

      function render() {
        const item = SENTENCES[idx];
        const st = state[idx];
        counter.textContent = `Sentence ${idx + 1} of ${SENTENCES.length}`;
        stage.innerHTML = '';

        item.chips.forEach((chip) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'tp1-chip';

          if (chip.role === 'S' && st.foundS) {
            btn.classList.add('found-S');
            btn.innerHTML = `<span class="tp1-chip-tag">S</span> ${chip.text}`;
          } else if (chip.role === 'V' && st.foundV) {
            btn.classList.add('found-V');
            btn.innerHTML = `<span class="tp1-chip-tag">V</span> ${chip.text}`;
          } else {
            btn.textContent = chip.text;
          }

          btn.addEventListener('click', () => {
            if (st.foundS && st.foundV) return;

            if (mode === 'S') {
              if (chip.role === 'S') {
                st.foundS = true;
                if (!st.foundV) {
                  mode = 'V';
                  updateModeUI();
                  setFeedback('Great! You found the Subject (S). Now select the Complete Verb (V).', 'ok');
                } else {
                  setFeedback(`Solved! ${item.summary}`, 'ok');
                }
                render();
                return;
              }
              btn.classList.add('wrong-flash');
              setTimeout(() => btn.classList.remove('wrong-flash'), 550);
              if (chip.role === 'V') {
                setFeedback('That is the Verb (V), not the Subject! Switch to "Select Verb" or pick the noun/gerund before it.', 'info');
              } else {
                setFeedback(chip.why || 'Not the subject — try again!', 'warn');
              }
            } else {
              if (chip.role === 'V') {
                st.foundV = true;
                if (!st.foundS) {
                  mode = 'S';
                  updateModeUI();
                  setFeedback('Nice! You found the Verb (V). Now select the True Subject (S).', 'ok');
                } else {
                  setFeedback(`Solved! ${item.summary}`, 'ok');
                }
                render();
                return;
              }
              btn.classList.add('wrong-flash');
              setTimeout(() => btn.classList.remove('wrong-flash'), 550);
              if (chip.role === 'S') {
                setFeedback('That is the Subject (S), not the Verb! Switch to "Select Subject" or find the main verb.', 'info');
              } else {
                setFeedback(chip.why || 'Not the complete verb — watch out for bare participles!', 'warn');
              }
            }
          });

          stage.appendChild(btn);
        });

        if (st.foundS && st.foundV) {
          setFeedback(`Solved! ${item.summary}`, 'ok');
        } else if (!feedback.textContent) {
          setFeedback('Select the True Subject (S) first, then the Complete Verb (V).', '');
        }

        renderPills();
        updateScore();
      }

      modeBtns.forEach((btn) => {
        const handler = () => {
          mode = btn.getAttribute('data-tp1-mode') || 'S';
          updateModeUI();
        };
        btn.addEventListener('click', handler);
        cleanupFns.push(() => btn.removeEventListener('click', handler));
      });

      const onPrev = () => {
        idx = (idx - 1 + SENTENCES.length) % SENTENCES.length;
        mode = state[idx].foundS && !state[idx].foundV ? 'V' : 'S';
        updateModeUI();
        setFeedback('Select the True Subject (S) and Complete Verb (V).', '');
        render();
      };

      const onNext = () => {
        idx = (idx + 1) % SENTENCES.length;
        mode = state[idx].foundS && !state[idx].foundV ? 'V' : 'S';
        updateModeUI();
        setFeedback('Select the True Subject (S) and Complete Verb (V).', '');
        render();
      };

      const onReveal = () => {
        state[idx].foundS = true;
        state[idx].foundV = true;
        render();
      };

      const onReset = () => {
        state.forEach((st) => {
          st.foundS = false;
          st.foundV = false;
        });
        idx = 0;
        mode = 'S';
        updateModeUI();
        setFeedback('Lab reset. Select the True Subject (S) and Complete Verb (V).', '');
        render();
      };

      prevBtn.addEventListener('click', onPrev);
      nextBtn.addEventListener('click', onNext);
      revealBtn.addEventListener('click', onReveal);
      if (resetBtn) resetBtn.addEventListener('click', onReset);

      cleanupFns.push(
        () => prevBtn.removeEventListener('click', onPrev),
        () => nextBtn.removeEventListener('click', onNext),
        () => revealBtn.removeEventListener('click', onReveal),
        () => { if (resetBtn) resetBtn.removeEventListener('click', onReset); }
      );

      updateModeUI();
      setFeedback('Select the True Subject (S) first, then the Complete Verb (V).', '');
      render();
    },

    unmount() {
      cleanupFns.forEach((fn) => fn());
      cleanupFns = [];
    }
  });
})();
