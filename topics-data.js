// Additional topics to extend the TOEFL app (topics 6-33)
export const ADDITIONAL_TOPICS = [
  {
    id: 'reduced-clauses',
    title: 'Reduced Clauses',
    priority: 'high',
    category: 'clauses',
    stage: 3,
    summary: 'Shortened clauses using -ing and -ed participles instead of full relative/adverb clauses.',
    explanation: `TOEFL loves reduced clauses. A relative clause with "who/which/that + be" can drop those words.\n\nRule: -ing for active, -ed/past participle for passive.\n\nAlso watch for dangling modifiers—the reduced clause must refer to the subject of the main clause.`,
    examples: [
      { wrong: 'Walking down the street, a car hit me.', right: 'Walking down the street, I was hit by a car.', note: 'The car wasn\'t walking! Dangling modifier.' },
      { wrong: 'The man who is standing there is my uncle.', right: 'The man standing there is my uncle.', note: 'Drop "who is" before the -ing form' },
      { wrong: 'The book that was written by Tolstoy is famous.', right: 'The book written by Tolstoy is famous.', note: 'Drop "that was" before the past participle' }
    ],
    traps: [
      { name: 'Dangling modifiers', detail: 'The reduced clause subject must match the main clause subject.', example: 'Sitting in the park, the birds sang beautifully. (Correct)' },
      { name: '-ing for active, -ed for passive', detail: 'Active = -ing; passive = -ed', example: 'The sleeping cat (active) vs. The broken vase (passive)' }
    ],
    questions: [
      {
        type: 'written-expression',
        prompt: 'Having finished their homework, the students were allowed to leave early.',
        words: ['Having finished', 'their homework', 'the students', 'were allowed'],
        underlined: [0, 2],
        answer: -1,
        explanation: 'Correct! The reduced clause "having finished" logically refers to "the students."'
      },
      {
        type: 'structure',
        prompt: 'The student _______ in the library is my classmate.',
        options: ['who studies', 'studied', 'studying', 'who is studying'],
        answer: 2,
        explanation: 'Reduced active adjective clause: "studying" (not "who is studying").'
      }
    ]
  },
  {
    id: 'word-order',
    title: 'Word Order',
    priority: 'high',
    category: 'core',
    stage: 3,
    summary: 'English word order is strict. Common TOEFL errors involve adjectives, adverbs, and questions.',
    explanation: `Standard order: Subject + Verb + Object + Manner + Place + Time.\n\nAdjective order: Opinion → Size → Age → Shape → Color → Origin → Material → Purpose → Noun.\n\nFrequency adverbs go before main verb or after "be".\n\nEmbedded questions use STATEMENT order, not question order.`,
    examples: [
      { wrong: 'I don\'t know where is he.', right: 'I don\'t know where he is.', note: 'Embedded questions = statement order' },
      { wrong: 'She doesn\'t run fast enough.', right: 'She doesn\'t run fast enough.', note: 'Enough after adjective/adverb' },
      { wrong: 'A beautiful small old table', right: 'A small beautiful old wooden table', note: 'Adjective order matters when stacked' }
    ],
    traps: [
      { name: 'Embedded question word order', detail: 'No inversion in embedded questions.', example: 'Tell me what you ate (not "what did you eat").' },
      { name: 'Enough placement', detail: 'Adj/adv + enough; enough + noun', example: 'fast enough, enough time' }
    ],
    questions: [
      {
        type: 'written-expression',
        prompt: 'I wonder that whether she will attend the party tonight.',
        words: ['I wonder', 'that whether', 'she will attend', 'tonight'],
        underlined: [1],
        answer: 1,
        explanation: 'Should be "whether" alone, not "that whether." Also check word order in embedded questions.'
      },
      {
        type: 'structure',
        prompt: 'He speaks French _______.',
        options: ['very fluently', 'very fluent', 'fluently very', 'fluent very'],
        answer: 0,
        explanation: 'Adverb + adverb: "very fluently" (adverbs can stack before the main action).'
      }
    ]
  },
  {
    id: 'redundancy',
    title: 'Redundancy & Conciseness',
    priority: 'high',
    category: 'core',
    stage: 3,
    summary: 'TOEFL marks redundancy as wrong. Avoid doubled meaning and unnecessary words.',
    explanation: `Watch for: \n• Doubled meaning (return back, repeat again, join together)\n• Double subjects (My brother he is...)\n• Double negatives (don\'t have no)\n\nAlways choose the more concise option.`,
    examples: [
      { wrong: 'My brother he is a doctor.', right: 'My brother is a doctor.', note: 'No double subject' },
      { wrong: 'I don\'t have no money.', right: 'I don\'t have any money. OR I have no money.', note: 'No double negatives' },
      { wrong: 'return back', right: 'return', note: '"Return" already means come back' },
      { wrong: 'the basic fundamentals', right: 'the fundamentals OR the basics', note: 'Doubled meaning' }
    ],
    traps: [
      { name: 'Double subjects', detail: 'Subject + pronoun = error', example: 'The book that I bought it... (NO "it")' },
      { name: 'Double negatives', detail: 'Not with "no," use "any" instead', example: '' }
    ],
    questions: [
      {
        type: 'written-expression',
        prompt: 'The book that I purchased yesterday it was very expensive.',
        words: ['The book', 'that I purchased', 'it was', 'very expensive'],
        underlined: [2],
        answer: 2,
        explanation: 'Double subject error. Remove "it"—the relative clause already references the book.'
      },
      {
        type: 'structure',
        prompt: 'She _______ the mountain after a difficult climb.',
        options: ['returned back to', 'returned to', 'came back to', 'went back to'],
        answer: 1,
        explanation: '"Returned to" is sufficient—no need for "back."'
      }
    ]
  },
  {
    id: 'pronouns',
    title: 'Pronoun Agreement & Reference',
    priority: 'high',
    category: 'core',
    stage: 3,
    summary: 'Pronouns must agree with antecedents in number, gender, and person. References must be clear.',
    explanation: `Agreement: singular subject → singular pronoun.\n\nSubject vs. object: I/we/he/she/it/you/they vs. me/us/him/her/it/you/them.\n\nAvoid ambiguous references: every pronoun must point to ONE clear antecedent.`,
    examples: [
      { wrong: 'Every student must bring their book.', right: 'Every student must bring his or her book.', note: 'Singular antecedent = singular pronoun' },
      { wrong: 'Between you and I...', right: 'Between you and me...', note: 'After preposition = object pronoun' },
      { wrong: 'When John met Bill, he was nervous.', right: 'When John met Bill, John was nervous.', note: 'Ambiguous reference—unclear who "he" is' }
    ],
    traps: [
      { name: 'Subject vs. object pronouns', detail: 'I/he vs. me/him; especially after prepositions', example: 'To him and me (not "I")' },
      { name: 'Its vs. It\'s', detail: 'Its = possessive; it\'s = it is', example: '' },
      { name: 'Ambiguous reference', detail: 'Every pronoun must clearly refer to ONE noun', example: '' }
    ],
    questions: [
      {
        type: 'written-expression',
        prompt: 'Him and she worked together on the project successfully.',
        words: ['Him', 'she', 'worked together', 'successfully'],
        underlined: [0, 1],
        answer: 0,
        explanation: 'Subject pronouns needed: "He and she" (not "Him and she").'
      },
      {
        type: 'structure',
        prompt: 'She is taller than _______.',
        options: ['me', 'I', 'myself', 'I am'],
        answer: 1,
        explanation: 'Formal TOEFL prefers "I (am)" in comparisons: "taller than I (am tall)".'
      }
    ]
  },
  {
    id: 'inversion',
    title: 'Subject-Verb Inversion',
    priority: 'high',
    category: 'core',
    stage: 3,
    summary: 'In certain structures, the verb comes before the subject. Common in negatives and conditionals.',
    explanation: `Inversion happens with:\n• Negative expressions at start: Never, Rarely, Seldom, Hardly, No sooner, Not only\n• Place expressions: On the hill stands a castle\n• Conditional (formal, "if" dropped): Had I known, Would have helped\n\nAfter inversion, use auxiliary + subject + verb, like question order.`,
    examples: [
      { wrong: 'Never I have seen such a thing.', right: 'Never have I seen such a thing.', note: 'Auxiliary inverts after negative' },
      { wrong: 'Rarely she complains about anything.', right: 'Rarely does she complain about anything.', note: 'Use "does" as auxiliary' },
      { wrong: 'Here comes the buses.', right: 'Here come the buses.', note: 'Verb agrees with subject "buses" (plural)' }
    ],
    traps: [
      { name: 'Negative expressions invert', detail: 'Never, Rarely, Hardly, No sooner, Not only, Only, Not until', example: '' },
      { name: 'Conditional inversion', detail: 'Had I known = If I had known', example: '' }
    ],
    questions: [
      {
        type: 'structure',
        prompt: '_______ the performance ended, the audience applauded loudly.',
        options: ['As soon as', 'Hardly had', 'No sooner than', 'No sooner had'],
        answer: 3,
        explanation: '"No sooner had" creates inversion: "No sooner had the performance ended than the audience applauded."'
      },
      {
        type: 'written-expression',
        prompt: 'Never in my life I have witnessed such a beautiful sunset.',
        words: ['Never', 'in my life', 'I have', 'witnessed'],
        underlined: [2, 3],
        answer: 2,
        explanation: 'Inversion needed: "Never have I witnessed" (not "I have").'
      }
    ]
  },
  {
    id: 'noun-clauses',
    title: 'Noun Clauses',
    priority: 'medium',
    category: 'clauses',
    stage: 4,
    summary: 'A noun clause functions as a noun (subject, object, or complement).',
    explanation: `Introduced by:\n• "that": I know that he is honest\n• wh-words (what, who, when, where, why, how): I don\'t know where he lives\n• whether/if: I wonder if she will come\n\nCritical: Noun clauses use STATEMENT order, NOT question order.\nAlso: "that" can be omitted in object position but NOT in subject position.`,
    examples: [
      { wrong: 'I don\'t know where is he.', right: 'I don\'t know where he is.', note: 'Statement word order in noun clause' },
      { wrong: 'He is honest is true.', right: 'That he is honest is true.', note: '"That" required when noun clause is the subject' },
      { wrong: 'Tell me what did you eat.', right: 'Tell me what you ate.', note: 'No question inversion in noun clauses' }
    ],
    traps: [
      { name: 'Noun clause word order', detail: 'Always statement order, never question inversion', example: '' },
      { name: '"that" in subject position', detail: '"That" is required as subject', example: 'That he lied is obvious.' }
    ],
    questions: [
      {
        type: 'written-expression',
        prompt: 'What he said was important to everyone who listened.',
        words: ['What he said', 'was important', 'to everyone', 'who listened'],
        underlined: [0],
        answer: -1,
        explanation: 'Correct! Noun clause "What he said" is the subject, with statement word order.'
      },
      {
        type: 'structure',
        prompt: 'I wonder _______ she will arrive on time.',
        options: ['that', 'if', 'what', 'whether'],
        answer: 3,
        explanation: '"Whether" or "if" for yes/no questions in noun clauses. "Whether" is more formal.'
      }
    ]
  },
  {
    id: 'gerunds-infinitives',
    title: 'Gerunds vs. Infinitives',
    priority: 'medium',
    category: 'verbs',
    stage: 4,
    summary: 'Some verbs are followed by gerunds (-ing), others by infinitives (to + V), and some by either.',
    explanation: `Gerund verbs: enjoy, avoid, finish, mind, suggest, recommend, consider, deny, admit, discuss\n\nInfinitive verbs: want, need, decide, plan, hope, expect, agree, refuse, promise\n\nEither: begin, start, continue, like, love, hate, prefer\n\nAfter prepositions: ALWAYS gerund.`,
    examples: [
      { wrong: 'I enjoy to swim.', right: 'I enjoy swimming.', note: '"Enjoy" takes gerund' },
      { wrong: 'She decided going home.', right: 'She decided to go home.', note: '"Decide" takes infinitive' },
      { wrong: 'She is good at to swim.', right: 'She is good at swimming.', note: 'After preposition "at" = gerund' },
      { wrong: 'He stopped smoking to answer the phone.', right: 'He stopped to smoke a cigarette.', note: '"Stop to" = pause in order to; "stop -ing" = quit' }
    ],
    traps: [
      { name: 'Gerund-only verbs', detail: 'MEGAFEPS: Mind, Enjoy, Give up, Avoid, Finish, Excuse, Practice, Suggest', example: '' },
      { name: 'Infinitive-only verbs', detail: 'Want, need, decide, plan, hope, expect, agree, refuse, promise', example: '' },
      { name: 'After prepositions', detail: 'ALWAYS gerund', example: 'interested in learning, thank you for helping' }
    ],
    questions: [
      {
        type: 'written-expression',
        prompt: 'The company suggested to implement new policies, but the staff refused to consider the changes.',
        words: ['suggested to implement', 'refused to consider', 'the changes'],
        underlined: [0],
        answer: 0,
        explanation: '"Suggest" takes a gerund: "suggested implementing" (or "that staff implement").'
      },
      {
        type: 'structure',
        prompt: 'She is looking forward to _______ the concert next month.',
        options: ['attend', 'attending', 'have attended', 'will attend'],
        answer: 1,
        explanation: 'After preposition "to" in "looking forward to" = gerund: "attending."'
      }
    ]
  },
  {
    id: 'modal-verbs',
    title: 'Modal Verbs',
    priority: 'medium',
    category: 'verbs',
    stage: 4,
    summary: 'Modals (can, could, may, might, must, should, will, would) are followed by the base verb.',
    explanation: `Modals + base form (NO "to," NO -s, NO -ed).\n\nUsage:\n• can/could = ability\n• may/might = permission, possibility\n• must = obligation, certainty\n• should = advice, expectation\n• will/would = future, conditional\n\nModals + have + V3 = past speculation.`,
    examples: [
      { wrong: 'She must to finish.', right: 'She must finish.', note: 'No "to" after modal' },
      { wrong: 'He musts be tired.', right: 'He must be tired.', note: 'No -s on modals' },
      { wrong: 'I could have went.', right: 'I could have gone.', note: 'Modal perfect: have + past participle' },
      { wrong: 'She should studied harder.', right: 'She should have studied harder.', note: 'Past regret: should have + V3' }
    ],
    traps: [
      { name: 'Modal + base verb', detail: 'No "to," no conjugation', example: 'can swim (not "can to swim" or "cans swim")' },
      { name: 'Modal perfect', detail: 'must/could/should have V3', example: 'She must have left early.' },
      { name: 'Can vs. able to', detail: 'Don\'t mix: "can swim" OR "be able to swim," not "can able to"', example: '' }
    ],
    questions: [
      {
        type: 'written-expression',
        prompt: 'You should to complete the assignment before the deadline.',
        words: ['should to', 'complete', 'the assignment', 'before'],
        underlined: [0],
        answer: 0,
        explanation: 'Modal should not be followed by "to": "should complete."'
      },
      {
        type: 'structure',
        prompt: 'If she had studied harder, she _______ passed the exam.',
        options: ['could have', 'could pass', 'must pass', 'will have'],
        answer: 0,
        explanation: 'Conditional Type 3 (past): would/could have + V3: "could have passed."'
      }
    ]
  },
  {
    id: 'articles-adv',
    title: 'Articles (Advanced)',
    priority: 'medium',
    category: 'special',
    stage: 4,
    summary: 'Advanced article rules: with superlatives, unique things, and idiomatic expressions.',
    explanation: `Rules:\n• Superlatives: always "the": the best, the most\n• Unique things: the sun, the moon, the president\n• Second mention: Use "the"\n• Plural proper names: the United States, the Philippines\n• Oceans/rivers/mountains: the Pacific, the Nile, the Alps\n• General statements: no article with plural or uncountable`,
    examples: [
      { wrong: 'The information are useful.', right: 'The information is useful.', note: 'Information is uncountable (singular verb)' },
      { wrong: 'She is the best student.', right: 'She is the best student.', note: 'Correct—superlative requires "the"' },
      { wrong: 'Dogs are animals.', right: 'Dogs are animals.', note: 'General plural = no article' }
    ],
    traps: [
      { name: 'Uncountable nouns', detail: 'information, advice, furniture, equipment, luggage, knowledge, progress', example: 'Much information (not "Many informations")' },
      { name: 'Unique things', detail: 'sun, moon, president, earth, world', example: 'The sun rises.' }
    ],
    questions: [
      {
        type: 'structure',
        prompt: '_______ news that I received was surprising.',
        options: ['A', 'The', 'An', 'Ø (no article)'],
        answer: 1,
        explanation: '"News" is uncountable, but requires "the" when specific: "The news is..."'
      },
      {
        type: 'written-expression',
        prompt: 'The students gave much helpful advice to the new employee.',
        words: ['much helpful', 'advice', 'to the', 'new employee'],
        underlined: [0],
        answer: -1,
        explanation: 'Correct! "Much advice" (uncountable noun, so "much" not "many").'
      }
    ]
  }
];

export const ADDITIONAL_STAGES_TOPICS = {
  stage1: ['parts-of-speech', 'sentence-components', 'phrases-clauses'],
  stage3: ['reduced-clauses', 'word-order', 'redundancy', 'pronouns', 'inversion'],
  stage4: ['noun-clauses', 'gerunds-infinitives', 'modal-verbs', 'articles-adv', 'passive-voice', 'conditional'],
  stage5: ['top-50-errors', 'confusable-pairs', 'idiomatic-prepositions', 'strategy-hub']
};

export const FOUNDATION_TOPICS = [
  {
    id: 'parts-of-speech',
    title: 'Parts of Speech',
    priority: 'foundation',
    category: 'foundation',
    stage: 1,
    summary: 'Every word belongs to one of 8 parts: noun, pronoun, verb, adjective, adverb, preposition, conjunction, article.',
    explanation: `Knowing the part of speech is the #1 skill for Word Form questions.\n\nCommon endings:\nNoun: -tion, -sion, -ment, -ness, -ity, -ence, -ance\nVerb: -ize, -ify, -ate, -en\nAdjective: -ful, -less, -ous, -ive, -al, -able\nAdverb: -ly`,
    examples: [
      { wrong: 'He speaks very fluent.', right: 'He speaks very fluently.', note: 'Adverb needed, not adjective' },
      { wrong: 'The decide was hard.', right: 'The decision was hard.', note: 'Noun needed, not verb' },
      { wrong: 'He is a quick.', right: 'He is quick.', note: 'Adjective without noun can stand alone after "be"' }
    ],
    traps: [
      { name: 'Word form endings', detail: 'Learn the common suffixes for each part of speech', example: '' },
      { name: 'Adverbs from adjectives', detail: 'Usually add -ly, but not "friendly," "lovely," "lonely" (still adjectives)', example: '' }
    ],
    questions: [
      {
        type: 'written-expression',
        prompt: 'The teacher\'s explanation was very clear and helpful to all the students.',
        words: ['explanation', 'clear', 'helpful'],
        underlined: [0, 1, 2],
        answer: -1,
        explanation: 'Correct! Explanation (noun), clear (adj after be), helpful (adj after be).'
      },
      {
        type: 'structure',
        prompt: 'The _______ of the experiment was crucial to the research.',
        options: ['success', 'successfully', 'successful', 'succeed'],
        answer: 0,
        explanation: 'After "the," use a noun: "success."'
      }
    ]
  },
  {
    id: 'sentence-components',
    title: 'Sentence Components',
    priority: 'foundation',
    category: 'foundation',
    stage: 1,
    summary: 'Every sentence needs at least a subject and a verb. Understand S-V-O-C patterns.',
    explanation: `5 basic patterns:\n1. S + V: Birds fly\n2. S + V + O: She reads books\n3. S + V + IO + DO: He gave me flowers\n4. S + V + C: She is a teacher\n5. S + V + O + C: They elected him president\n\nSubject = doer; Verb = action/state; Object = receiver; Complement = renames subject.`,
    examples: [
      { wrong: 'The students are study.', right: 'The students are studying.', note: 'Be + V-ing (not just V)' },
      { wrong: 'He gave me.', right: 'He gave me a gift.', note: 'Transitive verbs need an object' }
    ],
    traps: [
      { name: 'Linking verbs', detail: 'Be, seem, become, appear, look, feel, taste, sound = need complement, not object', example: 'She is happy (complement)' }
    ],
    questions: [
      {
        type: 'structure',
        prompt: 'The manager _______ the new proposal to the team yesterday.',
        options: ['presented', 'is presenting', 'presenting', 'will present'],
        answer: 0,
        explanation: 'Simple past for completed action: "presented."'
      },
      {
        type: 'written-expression',
        prompt: 'The committee decided that the budget increases was necessary for growth.',
        words: ['decided', 'budget increases', 'was', 'necessary'],
        underlined: [2],
        answer: 2,
        explanation: '"Budget increases" is plural, so should be "were," not "was."'
      }
    ]
  },
  {
    id: 'phrases-clauses',
    title: 'Phrases vs. Clauses',
    priority: 'foundation',
    category: 'foundation',
    stage: 1,
    summary: 'Phrase has no finite verb; clause has both subject and finite verb.',
    explanation: `Phrase examples:\n• Noun: the tall building\n• Verb: has been studying\n• Prepositional: under the table\n• Gerund: swimming in the lake\n• Infinitive: to learn English\n\nClause: She studies hard (has both S and V).`,
    examples: [
      { wrong: 'He is the student in the class most intelligent.', right: 'He is the most intelligent student in the class.', note: 'Word order matters' },
      { wrong: 'Although she was tired, but she continued.', right: 'Although she was tired, she continued.', note: '"Although" subordinates; no "but" needed' }
    ],
    traps: [
      { name: 'Dependent vs. independent', detail: 'Dependent = incomplete (needs main clause); independent = complete', example: '' }
    ],
    questions: [
      {
        type: 'structure',
        prompt: 'The students _______ in the library all afternoon.',
        options: ['studying', 'studied', 'are studying', 'to study'],
        answer: 2,
        explanation: 'Present continuous: "are studying."'
      }
    ]
  }
];
