import { defineLevels, definePlugin } from '@app/core';
import { Q } from '../../lib/questions';
import { WHY_ITEMS, WHY_NOTION, type WhyLink } from '../../lib/textes-questions';

// Comprendre les questions : répondre à « pourquoi ? ». Les petits mots qui annoncent la raison :
// parce que, car ; puis comme, à cause de, grâce à ; enfin alors, donc, où la raison est AVANT.

interface Params {
  link: WhyLink;
}
interface Data {
  link: WhyLink;
  word: string;
  answer: string;
}

export default definePlugin<'mcq', Params, Data>('mcq', {
  id: 'francais.lecture.trouve-raison',
  version: 1,
  title: 'Pourquoi ? Trouve la raison',
  description: 'Parce que, car, comme, alors, donc : les petits mots qui montrent la raison.',
  icon: '💡',
  notions: [WHY_NOTION],
  expectedLevel: 3,
  minVariety: 10,
  levels: defineLevels<Params>([
    { label: 'parce que, car', grade: 'CE1', params: { link: 'apres' } },
    { label: 'comme, à cause de, grâce à', grade: 'CE1', params: { link: 'comme' } },
    { label: 'alors, donc : la raison est avant', grade: 'CE1', params: { link: 'avant' } },
  ]),

  generate({ rng, params }) {
    const item = rng.pick(WHY_ITEMS.filter((i) => i.link === params.link));
    // Quand la raison est avant (alors, donc), la conséquence fait le piège.
    const labels = [item.answer, ...item.wrong, ...(item.link === 'avant' ? [item.effect] : [])];
    return {
      widget: 'mcq',
      instruction: 'LIS la phrase, puis COCHE la raison.',
      text: item.text,
      prompt: `${Q.pourquoi.icon} ${item.ask}`,
      choices: rng.shuffle(labels).map((label) => ({ id: label, label })),
      multiple: false,
      layout: 'list',
      data: { link: item.link, word: item.word, answer: item.answer },
    };
  },

  solve: (q) => ({ selected: [q.data.answer] }),

  explain: (q) =>
    q.data.link === 'avant'
      ? `« ${q.data.word} » annonce ce qui arrive ensuite : la raison est AVANT ce mot. La réponse : ${q.data.answer}.`
      : `« ${q.data.word} » annonce la raison : ${q.data.answer}.`,

  signature: (q) => q.text ?? '',
});
