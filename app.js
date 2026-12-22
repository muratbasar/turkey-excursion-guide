'use strict';
const topics = {
  port: [
    'Keep the ship’s all-aboard deadline and the terminal meeting point together.',
    'Where will we meet outside the terminal, and how much time will we leave before all aboard?',
  ],
  hotel: [
    'Keep the property name and exact entrance handy, especially in a pedestrian area.',
    'Will the vehicle reach my hotel entrance, or should we agree on a nearby landmark?',
  ],
  ruins: [
    'Pack water and shoes with grip for exposed stone paths.',
    'How far is the walk on uneven ground, and where can we pause in the shade?',
  ],
  museum: [
    'Save ticket details and any timed entry slots offline.',
    'Are tickets included, and have you checked opening days for our visit?',
  ],
  mosque: [
    'Plan clothing for the venue and a bag for shoes if required.',
    'Are there visiting restrictions or dress requirements during our time slot?',
  ],
  village: [
    'List any dietary needs to discuss before the meal.',
    'Which dishes and drinks are covered, and can the kitchen accommodate our needs?',
  ],
  pace: [
    'Decide how far the group is comfortable walking between breaks.',
    'Which parts have steps, and is there a shorter or step-free alternative?',
  ],
  family: [
    'Check which child seats and breaks your group needs.',
    'Can you confirm child seats for our vehicle and the age rules for tickets?',
  ],
  language: [
    'Agree on a preferred guide language before booking.',
    'Can you confirm the guide language in writing and list any supplement?',
  ],
  direct: [
    'Make a short list of the places you most want to see.',
    'Can you confirm a direct route with no retail visits, including workshop stops?',
  ],
};
function prepare(pickup, choices) {
  if (!['port', 'hotel'].includes(pickup)) throw new RangeError('Choose a pickup');
  const keys = [
    pickup,
    ...Object.keys(topics)
      .slice(2)
      .filter((key) => choices.includes(key)),
  ];
  return {
    carry: keys.map((k) => topics[k][0]),
    ask: [
      ...keys.map((k) => topics[k][1]),
      'What is the total for our group, including extras, and when do cancellation fees start?',
    ],
  };
}
function toText(plan) {
  return [
    'Before you set out',
    ...plan.carry.map((item) => '[ ] ' + item),
    '',
    'Ask your guide',
    ...plan.ask.map((item, i) => i + 1 + '. ' + item),
  ].join('\n');
}
if (typeof module !== 'undefined') module.exports = { prepare, toText };
if (typeof document !== 'undefined') {
  const root = document.querySelector('#tool');
  const selected = () =>
    prepare(
      root.querySelector('input[name=pickup]:checked').value,
      Array.from(root.querySelectorAll('input[type=checkbox]:checked'), (el) => el.value),
    );
  function update() {
    const plan = selected();
    for (const key of ['carry', 'ask']) {
      root.querySelector('#' + key).replaceChildren(
        ...plan[key].map((text) => {
          const li = document.createElement('li');
          li.textContent = text;
          return li;
        }),
      );
    }
    document.getElementById('count').textContent =
      plan.carry.length + ' reminders · ' + plan.ask.length + ' questions';
  }
  root.addEventListener('change', update);
  document.getElementById('clear').onclick = () => {
    root.querySelectorAll('input').forEach((el) => (el.checked = el.defaultChecked));
    update();
  };
  document.getElementById('download').onclick = () => {
    const a = document.createElement('a');
    const url = URL.createObjectURL(
      new Blob([toText(selected())], { type: 'text/plain;charset=utf-8' }),
    );
    a.href = url;
    a.download = 'turkey-excursion-notes.txt';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };
  update();
}

if (typeof document !== 'undefined') {
  document.getElementById('print-plan').addEventListener('click', () => window.print());
}
