const tabs = [...document.querySelectorAll('[data-tab]')];

function selectTab(name) {
  for (const tab of tabs) {
    const selected = tab.dataset.tab === name;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    const panel = document.getElementById(`${tab.dataset.tab}-panel`);
    panel.hidden = !selected;
    panel.classList.toggle('active', selected);
  }
}

for (const tab of tabs) {
  tab.addEventListener('click', () => selectTab(tab.dataset.tab));
  tab.addEventListener('keydown', (event) => {
    const current = tabs.indexOf(tab);
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = tabs[(current + direction + tabs.length) % tabs.length];
    selectTab(next.dataset.tab);
    next.focus();
  });
}

const questions = [
  {
    prompt: 'Across repeated random samples, which value changes?',
    options: ['The population mean μ', 'The sample mean x̄', 'Both always change'],
    answer: 1,
    explanation: 'x̄ changes because the observations in each sample change. μ is a fixed population value.'
  },
  {
    prompt: 'Can n=12 with strong skew and two extreme outliers support this t interval?',
    options: ['Yes, because the sample is random', 'No, the small sample fails the nearly-normal check', 'Yes, because t fixes outliers'],
    answer: 1,
    explanation: 'Randomness alone is not enough. With a small sample, strong skew and outliers make the t method unreliable.'
  },
  {
    prompt: 'For n=36, s=12, and t*=2, what are SE and ME?',
    options: ['SE=2, ME=4', 'SE=3, ME=6', 'SE=2, ME=2'],
    answer: 0,
    explanation: 'SE=12/√36=12/6=2. Then ME=2×2=4.'
  },
  {
    prompt: 'If x̄=50 and ME=4, which interval is correct?',
    options: ['(48, 52)', '(46, 54)', '(44, 56)'],
    answer: 1,
    explanation: 'Use estimate ± margin: 50−4=46 and 50+4=54.'
  },
  {
    prompt: 'What does 95% confidence mean?',
    options: ['This fixed interval has a 95% chance to contain μ', '95% of individual values are inside', 'About 95% of intervals made by this method over repeated samples capture μ'],
    answer: 2,
    explanation: 'The confidence level describes the method’s long-run capture rate. After collection, μ and the endpoints are fixed.'
  },
  {
    prompt: 'If n grows from 25 to 100 while s stays similar, what happens to SE?',
    options: ['It doubles', 'It is cut in half', 'It stays the same'],
    answer: 1,
    explanation: '√n grows from 5 to 10, so the denominator doubles and SE is cut in half.'
  }
];

const quizRoot = document.getElementById('quiz-questions');
const quizForm = document.getElementById('quiz-form');
const quizScore = document.getElementById('quiz-score');

questions.forEach((question, index) => {
  const fieldset = document.createElement('fieldset');
  fieldset.className = 'quiz-question';
  const legend = document.createElement('legend');
  legend.textContent = `${index + 1}. ${question.prompt}`;
  fieldset.append(legend);

  question.options.forEach((option, optionIndex) => {
    const label = document.createElement('label');
    label.className = 'quiz-option';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = `question-${index}`;
    input.value = String(optionIndex);
    label.append(input, document.createTextNode(option));
    fieldset.append(label);
  });

  const feedback = document.createElement('p');
  feedback.className = 'feedback';
  feedback.id = `feedback-${index}`;
  feedback.setAttribute('aria-live', 'polite');
  fieldset.append(feedback);
  quizRoot.append(fieldset);
});

quizForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let score = 0;
  questions.forEach((question, index) => {
    const selected = quizForm.querySelector(`input[name="question-${index}"]:checked`);
    const feedback = document.getElementById(`feedback-${index}`);
    const correct = selected && Number(selected.value) === question.answer;
    score += correct ? 1 : 0;
    feedback.className = `feedback show ${correct ? 'correct' : 'incorrect'}`;
    feedback.textContent = `${correct ? 'Correct.' : selected ? 'Not yet.' : 'Choose an answer.'} ${question.explanation}`;
  });
  quizScore.value = `${score}/6 correct`;
  quizScore.textContent = `${score}/6 correct`;
});

quizForm.addEventListener('reset', () => {
  requestAnimationFrame(() => {
    for (const feedback of document.querySelectorAll('.feedback')) {
      feedback.className = 'feedback';
      feedback.textContent = '';
    }
    quizScore.value = '';
    quizScore.textContent = '';
  });
});
