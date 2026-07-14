import type { LevelMeta, Passage } from '../types'

export const LEVELS: LevelMeta[] = [
  {
    level: 'A1',
    name: 'Beginner',
    description: 'Short, everyday texts. Simple sentences and familiar words.',
    focus: 'Find basic facts: who, what, where.',
  },
  {
    level: 'A2',
    name: 'Elementary',
    description: 'Simple connected texts about routine life and clear needs.',
    focus: 'Understand the main idea and a few details.',
  },
  {
    level: 'B1',
    name: 'Intermediate',
    description: 'Clear standard texts on familiar topics and personal interest.',
    focus: 'Follow an argument and pick out specific information.',
  },
  {
    level: 'B2',
    name: 'Upper Intermediate',
    description: 'Articles and reports with viewpoints and some complex language.',
    focus: 'Infer meaning and compare opinions.',
  },
  {
    level: 'C1',
    name: 'Advanced',
    description: 'Longer, denser texts with nuance, tone, and implied meaning.',
    focus: 'Read between the lines and evaluate attitude.',
  },
]

export const PASSAGES: Passage[] = [
  // ─── A1 ───────────────────────────────────────────────
  {
    id: 'a1-market',
    level: 'A1',
    title: 'At the Market',
    topic: 'Daily life',
    wordCount: 78,
    text: `My name is Ana. Every Saturday I go to the market with my mother. The market is near our house. It is big and busy.

We buy fruit and vegetables. Today we buy apples, bananas, and tomatoes. The apples are red and sweet. My mother likes tomatoes for soup.

There is also a flower shop. I buy yellow flowers for my grandmother. She smiles when she sees them. Then we go home and cook lunch together.`,
    questions: [
      {
        id: 'a1-market-q1',
        type: 'multiple',
        prompt: 'When does Ana go to the market?',
        options: ['Every Monday', 'Every Saturday', 'Every Sunday', 'Every Friday'],
        answer: 1,
        explanation: 'The text says: “Every Saturday I go to the market.”',
      },
      {
        id: 'a1-market-q2',
        type: 'multiple',
        prompt: 'What fruit do they buy today?',
        options: ['Oranges and grapes', 'Apples and bananas', 'Only bananas', 'Only apples'],
        answer: 1,
        explanation: 'They buy apples, bananas, and tomatoes.',
      },
      {
        id: 'a1-market-q3',
        type: 'truefalse',
        prompt: 'Ana buys flowers for her mother.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'She buys yellow flowers for her grandmother, not her mother.',
      },
      {
        id: 'a1-market-q4',
        type: 'multiple',
        prompt: 'Where is the market?',
        options: ['Far from their house', 'Near their house', 'In another city', 'Next to a school'],
        answer: 1,
        explanation: 'The market is near their house.',
      },
    ],
  },
  {
    id: 'a1-school',
    level: 'A1',
    title: 'My School Day',
    topic: 'School',
    wordCount: 85,
    text: `Hello! I am Leo. I am ten years old. I go to school at eight o’clock. My school is blue and white.

In the morning I have maths and English. I like English because we sing songs. At twelve o’clock I eat lunch with my friends. After lunch we play football in the yard.

School ends at three o’clock. Then I go home and do my homework. In the evening I watch TV with my sister.`,
    questions: [
      {
        id: 'a1-school-q1',
        type: 'multiple',
        prompt: 'What time does Leo start school?',
        options: ['Seven o’clock', 'Eight o’clock', 'Nine o’clock', 'Three o’clock'],
        answer: 1,
        explanation: 'He goes to school at eight o’clock.',
      },
      {
        id: 'a1-school-q2',
        type: 'multiple',
        prompt: 'Why does Leo like English?',
        options: ['Because it is easy', 'Because they sing songs', 'Because he has no homework', 'Because his friend teaches it'],
        answer: 1,
        explanation: 'He likes English because they sing songs.',
      },
      {
        id: 'a1-school-q3',
        type: 'truefalse',
        prompt: 'Leo plays football before lunch.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'He plays football after lunch.',
      },
      {
        id: 'a1-school-q4',
        type: 'multiple',
        prompt: 'What does Leo do in the evening?',
        options: ['He cooks dinner', 'He goes to the park', 'He watches TV with his sister', 'He visits his grandmother'],
        answer: 2,
        explanation: 'In the evening he watches TV with his sister.',
      },
    ],
  },

  // ─── A2 ───────────────────────────────────────────────
  {
    id: 'a2-trip',
    level: 'A2',
    title: 'A Weekend Trip',
    topic: 'Travel',
    wordCount: 142,
    text: `Last weekend, Mia and her family took a short trip to the coast. They left home early on Saturday morning because they wanted to avoid the traffic. The journey by car took about two hours.

When they arrived, the weather was cloudy, but it did not rain. They walked along the beach and collected small shells. Mia’s brother built a sandcastle, and their dog ran in and out of the water.

In the afternoon they found a small café near the pier. Mia ordered fish and chips, and her parents shared a large salad. After lunch, they visited a tiny museum about local fishing boats. Mia learned that fishermen used to leave before sunrise.

On Sunday they went home. Mia felt tired but happy. She wrote a short diary entry about the trip and stuck three shells on the cover of her notebook.`,
    questions: [
      {
        id: 'a2-trip-q1',
        type: 'multiple',
        prompt: 'Why did the family leave early?',
        options: ['To see the sunrise', 'To avoid traffic', 'Because the museum opened early', 'Because it was raining'],
        answer: 1,
        explanation: 'They left early to avoid the traffic.',
      },
      {
        id: 'a2-trip-q2',
        type: 'multiple',
        prompt: 'What was the weather like when they arrived?',
        options: ['Sunny and hot', 'Stormy', 'Cloudy but dry', 'Snowing'],
        answer: 2,
        explanation: 'It was cloudy, but it did not rain.',
      },
      {
        id: 'a2-trip-q3',
        type: 'truefalse',
        prompt: 'Mia ordered a salad at the café.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Mia ordered fish and chips; her parents shared a salad.',
      },
      {
        id: 'a2-trip-q4',
        type: 'multiple',
        prompt: 'What did Mia learn at the museum?',
        options: [
          'Fishermen used to leave before sunrise',
          'The pier was built last year',
          'Dogs are not allowed on the beach',
          'The café opened in 1990',
        ],
        answer: 0,
        explanation: 'She learned that fishermen used to leave before sunrise.',
      },
    ],
  },
  {
    id: 'a2-club',
    level: 'A2',
    title: 'The Community Garden Club',
    topic: 'Community',
    wordCount: 138,
    text: `Every Wednesday after work, Jonas joins the community garden club in his neighbourhood. The club meets in a green space behind the library. Members grow vegetables, herbs, and a few flowers.

Jonas started coming because he wanted to learn how to grow tomatoes. Now he also helps new members plant seeds and water the beds. The club is free, but people sometimes bring tools or share recipes.

Last month the club organised a small open day. Visitors could taste fresh salad and buy homemade jam. The money from the jam sales will buy new gloves and watering cans.

Jonas says the best part is not only the food. He enjoys meeting neighbours and spending quiet time outdoors after a busy day at the office.`,
    questions: [
      {
        id: 'a2-club-q1',
        type: 'multiple',
        prompt: 'Where does the club meet?',
        options: ['In Jonas’s garden', 'Behind the library', 'At the office', 'In a schoolyard'],
        answer: 1,
        explanation: 'They meet in a green space behind the library.',
      },
      {
        id: 'a2-club-q2',
        type: 'multiple',
        prompt: 'Why did Jonas first join the club?',
        options: ['To sell jam', 'To meet his boss', 'To learn to grow tomatoes', 'To water flowers for free'],
        answer: 2,
        explanation: 'He wanted to learn how to grow tomatoes.',
      },
      {
        id: 'a2-club-q3',
        type: 'truefalse',
        prompt: 'Members must pay a fee to join.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'The club is free.',
      },
      {
        id: 'a2-club-q4',
        type: 'multiple',
        prompt: 'What will the jam money buy?',
        options: ['More salad', 'New gloves and watering cans', 'Library books', 'Office chairs'],
        answer: 1,
        explanation: 'The money will buy new gloves and watering cans.',
      },
    ],
  },

  // ─── B1 ───────────────────────────────────────────────
  {
    id: 'b1-remote',
    level: 'B1',
    title: 'Working From Home',
    topic: 'Work & lifestyle',
    wordCount: 198,
    text: `Remote work has become common in many offices, but it is not always as simple as it looks. For some people, working from home means more flexibility: they can start earlier, take a break when they need it, and avoid a long commute. Parents often appreciate being closer to their children during the day.

However, remote work also brings challenges. It can be harder to separate work from free time if your desk is in the living room. Some employees feel lonely because they miss informal conversations with colleagues. Meetings online can also become tiring when they fill the whole calendar.

Good habits help. Experts suggest creating a clear schedule, taking short walks between tasks, and keeping one space mainly for work. Companies that support remote staff often organise weekly video check-ins and occasional office days so teams still feel connected.

Whether remote work is “better” depends on the person and the job. The most successful workers usually treat home days with the same seriousness as office days — and protect their evenings just as carefully.`,
    questions: [
      {
        id: 'b1-remote-q1',
        type: 'multiple',
        prompt: 'According to the text, what is one advantage of remote work?',
        options: [
          'Longer meetings',
          'Avoiding a long commute',
          'More loneliness',
          'Working only in the living room',
        ],
        answer: 1,
        explanation: 'One listed advantage is avoiding a long commute.',
      },
      {
        id: 'b1-remote-q2',
        type: 'multiple',
        prompt: 'Why might some employees feel lonely?',
        options: [
          'They have too many office days',
          'They miss informal conversations with colleagues',
          'They walk too much between tasks',
          'They start work too early',
        ],
        answer: 1,
        explanation: 'Some miss informal conversations with colleagues.',
      },
      {
        id: 'b1-remote-q3',
        type: 'truefalse',
        prompt: 'The writer says remote work is always better than office work.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'The text says it depends on the person and the job.',
      },
      {
        id: 'b1-remote-q4',
        type: 'multiple',
        prompt: 'What do experts suggest?',
        options: [
          'Filling the calendar with meetings',
          'Working from the sofa all day',
          'Creating a clear schedule and protecting evenings',
          'Avoiding all video check-ins',
        ],
        answer: 2,
        explanation: 'Experts suggest a clear schedule; successful workers also protect evenings.',
      },
    ],
  },
  {
    id: 'b1-plastic',
    level: 'B1',
    title: 'A Town Without Single-Use Plastic',
    topic: 'Environment',
    wordCount: 205,
    text: `Three years ago, the small coastal town of Port Ellen decided to reduce single-use plastic. The idea started with students at the local secondary school. They presented a plan to the town council after noticing plastic bottles and bags on the beach every weekend.

The council did not ban plastic overnight. Instead, it introduced a step-by-step programme. First, shops received free reusable bags for customers. Next, cafés were encouraged to offer discounts to people who brought their own cups. Later, a water refill station was installed near the pier so visitors did not need bottled water.

Not everyone agreed at first. Some shop owners worried that tourists would complain. In practice, many visitors liked the cleaner streets and shared photos of the refill station online. Local businesses reported that sustainable products actually attracted new customers.

Today Port Ellen still uses some plastic packaging where there is no easy alternative, but disposable bags and cups are rare. The students who started the campaign now help other schools copy the model. Their message is simple: big change often begins with small, practical habits.`,
    questions: [
      {
        id: 'b1-plastic-q1',
        type: 'multiple',
        prompt: 'Who started the plastic-reduction idea?',
        options: ['Tourists', 'Café owners', 'Secondary school students', 'A national government'],
        answer: 2,
        explanation: 'Students at the local secondary school presented the plan.',
      },
      {
        id: 'b1-plastic-q2',
        type: 'multiple',
        prompt: 'How did the council approach the change?',
        options: [
          'It banned all plastic immediately',
          'It ignored the students',
          'It used a step-by-step programme',
          'It closed the pier',
        ],
        answer: 2,
        explanation: 'It introduced a step-by-step programme.',
      },
      {
        id: 'b1-plastic-q3',
        type: 'truefalse',
        prompt: 'Shop owners were all happy about the plan from the beginning.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Some shop owners worried that tourists would complain.',
      },
      {
        id: 'b1-plastic-q4',
        type: 'multiple',
        prompt: 'What is the students’ main message?',
        options: [
          'Plastic is never useful',
          'Only governments can make change',
          'Big change often begins with small habits',
          'Tourists should stay away from beaches',
        ],
        answer: 2,
        explanation: 'Their message is that big change often begins with small, practical habits.',
      },
    ],
  },

  // ─── B2 ───────────────────────────────────────────────
  {
    id: 'b2-sleep',
    level: 'B2',
    title: 'The Quiet Power of Sleep',
    topic: 'Health & science',
    wordCount: 268,
    text: `For years, ambition has been measured by how little sleep a person claims to need. Late nights are treated as proof of dedication, and rest is framed as something to “catch up on” later. A growing body of research suggests this attitude is not only outdated but also costly.

Sleep is not simply downtime. During deep sleep, the brain consolidates memories, repairs tissue, and regulates hormones that influence appetite and mood. People who regularly sleep fewer than six hours are more likely to struggle with concentration, emotional control, and long-term health risks. Yet many adults still treat exhaustion as normal.

Why does the culture resist rest? Part of the answer is visibility. Emails sent at midnight look impressive; eight quiet hours in bed do not. Another reason is misunderstanding: naps and early nights are sometimes viewed as laziness rather than recovery. Employers who praise “hustle” while ignoring recovery accidentally reward behaviour that reduces performance.

Useful change does not require dramatic lifestyle reinvention. Consistent bedtimes, darker bedrooms, and fewer late-screen sessions already improve sleep quality for many people. Some companies now protect meeting-free mornings or discourage after-hours messages — not as kindness alone, but as strategy.

The strongest workers, athletes, and students are rarely those who fight biology the longest. They are the ones who treat sleep as part of the work, not as its enemy.`,
    questions: [
      {
        id: 'b2-sleep-q1',
        type: 'multiple',
        prompt: 'What attitude toward sleep does the writer criticise?',
        options: [
          'Treating rest as essential to performance',
          'Treating little sleep as a sign of dedication',
          'Encouraging darker bedrooms',
          'Protecting meeting-free mornings',
        ],
        answer: 1,
        explanation: 'The writer criticises measuring ambition by how little sleep people claim to need.',
      },
      {
        id: 'b2-sleep-q2',
        type: 'multiple',
        prompt: 'According to the text, what happens during deep sleep?',
        options: [
          'The brain consolidates memories and the body repairs tissue',
          'People send more impressive emails',
          'Ambition automatically increases',
          'Hormones stop influencing mood'],
        answer: 0,
        explanation: 'Deep sleep helps consolidate memories, repair tissue, and regulate hormones.',
      },
      {
        id: 'b2-sleep-q3',
        type: 'truefalse',
        prompt: 'The writer believes midnight emails are the best measure of good work.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Midnight emails are described as looking impressive, not as genuine proof of quality.',
      },
      {
        id: 'b2-sleep-q4',
        type: 'multiple',
        prompt: 'What is the writer’s overall conclusion?',
        options: [
          'Sleep should be sacrificed for success',
          'Only athletes need consistent rest',
          'Sleep should be treated as part of effective work',
          'Late-screen sessions improve recovery',
        ],
        answer: 2,
        explanation: 'The ending states that the strongest performers treat sleep as part of the work.',
      },
    ],
  },
  {
    id: 'b2-cities',
    level: 'B2',
    title: 'Are Superstar Cities Still Worth It?',
    topic: 'Society & cities',
    wordCount: 275,
    text: `Global cities once seemed like the clearest path to opportunity. Ambitious graduates moved to places like London, New York, or Singapore for dense networks, cultural energy, and better salaries. That story is still true for some careers — but it is no longer automatic.

Housing costs have risen faster than wages in many capitals. Commute times stretch, and competition for entry-level roles can be fierce. At the same time, remote and hybrid work have weakened the old assumption that talent must live next door to headquarters. Secondary cities and smaller towns now advertise quieter streets, lower rents, and faster routes to leadership responsibility.

Supporters of big-city life argue that nothing replaces spontaneous collaboration: the chance meeting, the gallery opening, the late conversation after a conference. Critics answer that digital tools already recreate much of that network — and that burnout thrives where living costs force people to work only to keep a flat.

The wiser question may not be “big city or small town?” but “what kind of progress matters to me now?” A young designer hunting rare mentorship may still need a cultural centre. A mid-career engineer with a family may gain more from space, sleep, and a shorter week. Place is no longer only a status symbol; it is a strategy.

People who choose deliberately — instead of following a default map — tend to sound less disappointed later.`,
    questions: [
      {
        id: 'b2-cities-q1',
        type: 'multiple',
        prompt: 'What has weakened the assumption that talent must live near headquarters?',
        options: [
          'Gallery openings',
          'Remote and hybrid work',
          'Higher salaries in capitals',
          'Longer conference evenings',
        ],
        answer: 1,
        explanation: 'Remote and hybrid work have weakened that assumption.',
      },
      {
        id: 'b2-cities-q2',
        type: 'multiple',
        prompt: 'What do supporters of big-city life value most, according to the text?',
        options: [
          'Lower rents',
          'Shorter weeks',
          'Spontaneous collaboration and cultural energy',
          'Avoiding all competition',
        ],
        answer: 2,
        explanation: 'Supporters emphasise spontaneous collaboration and cultural life.',
      },
      {
        id: 'b2-cities-q3',
        type: 'truefalse',
        prompt: 'The writer says every graduate should move to a global capital.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'The writer argues for deliberate choice based on personal goals, not a default move.',
      },
      {
        id: 'b2-cities-q4',
        type: 'multiple',
        prompt: 'What does the writer suggest place has become?',
        options: [
          'Only a status symbol',
          'A strategy, not merely a status symbol',
          'Irrelevant because of digital tools',
          'Useful only for designers',
        ],
        answer: 1,
        explanation: 'Place is described as a strategy rather than only a status symbol.',
      },
    ],
  },

  // ─── C1 ───────────────────────────────────────────────
  {
    id: 'c1-attention',
    level: 'C1',
    title: 'The Economy of Attention',
    topic: 'Culture & media',
    wordCount: 320,
    text: `We often speak as if attention were a private virtue — something individuals either possess or squander. In practice, attention has become an industrial resource. Platforms compete to capture it, advertisers bid for fragments of it, and entire product designs are engineered to interrupt the fragile moment when a person might otherwise think uninterrupted thoughts.

The result is not merely distraction. It is a subtle redistribution of cognitive power. When reading is repeatedly broken into glances, complex arguments become harder to follow and easier to distrust. Outrage travels lightly; nuance demands duration. A public that rarely sustains focus is therefore more vulnerable to simplification, not because it is unintelligent, but because the environment rewards speed over depth.

Critics of this diagnosis sometimes reply that people have always complained about new media: novels once threatened virtue; radio once threatened conversation; television once threatened literacy. The comparison is fair but incomplete. Earlier media arrived; they did not continuously adapt themselves, minute by minute, to the weakest reflex in the user. Personalised feeds do.

Yet fatalism is another form of distraction. Attention can be defended at personal and institutional levels: device-free hours, slower formats, classrooms that treat sustained reading as a civic skill rather than an old-fashioned hobby. None of these restore a pre-digital paradise. They do something more realistic — they create pockets of concentration in which judgement can still ripen.

The question, then, is not whether technology is good or bad. It is whether we are willing to treat attention as infrastructure: something a society must protect if it wants citizens capable of understanding anything longer than a slogan.`,
    questions: [
      {
        id: 'c1-attention-q1',
        type: 'multiple',
        prompt: 'What does the writer mean by calling attention an “industrial resource”?',
        options: [
          'Attention is mainly a private moral quality',
          'Attention is mined, sold, and engineered by commercial systems',
          'Attention belongs only to governments',
          'Attention cannot be influenced by design',
        ],
        answer: 1,
        explanation: 'Platforms, advertisers, and product design treat attention as something to capture and monetise.',
      },
      {
        id: 'c1-attention-q2',
        type: 'multiple',
        prompt: 'Why does the writer find the “people always complained about media” argument incomplete?',
        options: [
          'Because novels never affected society',
          'Because older media adapted continuously to users’ weakest reflexes',
          'Because personalised feeds adapt continuously in a way earlier media did not',
          'Because television improved literacy',
        ],
        answer: 2,
        explanation: 'Earlier media arrived but did not personalise themselves minute by minute; feeds do.',
      },
      {
        id: 'c1-attention-q3',
        type: 'truefalse',
        prompt: 'The writer argues that modern distraction proves the public is unintelligent.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'The text says vulnerability comes from the environment, not lack of intelligence.',
      },
      {
        id: 'c1-attention-q4',
        type: 'multiple',
        prompt: 'What stance does the ending take?',
        options: [
          'Technology is simply bad and should be abandoned',
          'Attention should be treated as social infrastructure worth protecting',
          'Slogans are the natural future of public speech',
          'Device-free hours are pointless nostalgia',
        ],
        answer: 1,
        explanation: 'The final paragraph frames attention as infrastructure a society must protect.',
      },
    ],
  },
  {
    id: 'c1-translation',
    level: 'C1',
    title: 'What Translation Really Does',
    topic: 'Language & literature',
    wordCount: 315,
    text: `Popular discussion still treats translation as a mechanical transfer: take words from Language A, replace them with equivalents in Language B, and the meaning arrives intact. Professional translators know this is a comforting fiction. Languages do not store reality in matching boxes. A single word may carry history, tone, class, and humour that no “equivalent” can hold without leakage.

This is why faithful translation is less about dictionary accuracy than about responsible decision-making. Should a culturally specific joke be explained, replaced, or allowed to remain slightly strange? Should a formal register become slightly softer so that a modern audience does not mishear coldness as hostility? Every choice reveals what the translator believes the text is doing — entertaining, persuading, mourning, mocking.

Machine translation has made the mechanical fantasy more seductive. Instant output looks complete; fluency can hide misunderstanding. For weather reports and hotel bookings, that may be enough. For literature, diplomacy, or medical consent, approxima­tion is not a minor inconvenience — it is a risk. The most skilled human translators do not compete with machines by typing faster; they compete by noticing what is at stake.

Perhaps the more honest metaphor is not transfer but performance. A translator interprets a score written in another tradition and renders it playable for new listeners. Some performances are cautious, others bold; all are acts of authorship under constraint. When we praise a translation for “disappearing,” we may actually be praising the illusion of neutrality. The better question is whether the translation makes the original’s force available again — even if a few edges change shape in the crossing.`,
    questions: [
      {
        id: 'c1-translation-q1',
        type: 'multiple',
        prompt: 'Why does the writer call dictionary-style equivalence a “comforting fiction”?',
        options: [
          'Because translators dislike dictionaries',
          'Because languages package meaning differently, with tone and culture that often do not match one-to-one',
          'Because machine translation is always wrong',
          'Because readers prefer strange jokes',
        ],
        answer: 1,
        explanation: 'Languages do not store reality in matching boxes; words carry history, tone, and culture.',
      },
      {
        id: 'c1-translation-q2',
        type: 'multiple',
        prompt: 'According to the passage, what do skilled human translators notice that machines may miss?',
        options: [
          'How to type faster',
          'Only hotel booking phrases',
          'What is at stake in tone, risk, and purpose',
          'How to make every joke disappear',
        ],
        answer: 2,
        explanation: 'They compete by noticing what is at stake, not by speed.',
      },
      {
        id: 'c1-translation-q3',
        type: 'truefalse',
        prompt: 'The writer believes a translation that “disappears” is always the best translation.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Praising disappearance may praise an illusion of neutrality; force and effect matter more.',
      },
      {
        id: 'c1-translation-q4',
        type: 'multiple',
        prompt: 'What metaphor does the writer prefer for translation?',
        options: [
          'Mechanical transfer between matching boxes',
          'A race against typing machines',
          'A performance that reinterprets a score for new listeners',
          'A weather report',
        ],
        answer: 2,
        explanation: 'Translation is compared to performing a score for new listeners.',
      },
    ],
  },
]

export function getPassagesByLevel(level: string): Passage[] {
  return PASSAGES.filter((p) => p.level === level)
}

export function getPassageById(id: string): Passage | undefined {
  return PASSAGES.find((p) => p.id === id)
}
