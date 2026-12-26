/**
 * Everything the About page says about the student, kept separate from layout so it can be
 * reviewed and edited in one place. Only facts from the student's own application belong here.
 * Never add contact details, addresses, birthdates, family, immigration, or financial information.
 */

export interface Highlight {
  value: string;
  label: string;
}

export interface Fact {
  title: string;
  detail?: string;
  meta?: string;
}

export interface Step {
  title: string;
  detail: string;
}

export interface StoryBlock {
  heading: string;
  body: string;
  /** Optional "how it fits together" walkthrough shown after the paragraph. */
  steps?: Step[];
}

export const profile = {
  name: "Varshitha Anand Babu",
  tagline: "Computer science student, builder, and chess player",
  classOf: "Class of 2027",
  intro: [
    "I'm a senior at Downingtown High School West, also studying mathematics and natural science at Delaware County Community College. I found computer science in 10th grade, and it quickly became the way I think: ask a precise question, build something to test it, and be honest about what the result shows.",
    "Since then I have co-built FaceAidAI, an AI app that more than 10,000 people have used, climbed to a 2100 rating at chess, and started ProCoder Learning, a free site that teaches technical subjects to anyone.",
  ],
} as const;

export const highlights: Highlight[] = [
  { value: "10,000+", label: "people have used FaceAidAI, the AI app I co-built" },
  { value: "2100", label: "peak Chess.com rating, in the top 0.5% of players worldwide" },
  { value: "2 years", label: "on the President's List at Delaware County Community College" },
];

export const leadership = {
  title: "Extracurricular Leadership & Technical Impact",
  lede: "For me, leadership means owning the part of a problem that nobody else will check.",
  blocks: [
    {
      heading: "Learning by building: FaceAidAI",
      body: "I learn best by building, whether that is in code, online, or across a chessboard. FaceAidAI began with a question I could not stop thinking about: could a computer look at a face and help someone find makeup, skincare, grooming, hairstyles and fashion that suit them? I built it with one co-founder and led the machine-learning and data side, from the first prototype to launch. More than 10,000 people have used it. Here is how the pieces fit together.",
      steps: [
        {
          title: "Understand",
          detail: "A convolutional neural network I trained reads traits such as hair color, eye color and skin tone.",
        },
        {
          title: "Organize",
          detail: "Those traits become tags in a JSON data model of overlapping attributes and attribute combinations.",
        },
        {
          title: "Recommend",
          detail: "The recommendation logic matches each person's combination to suggestions across five categories.",
        },
        {
          title: "Check",
          detail: "Before launch I tested the logic, the controls and the edge cases, so the results hold up for real people.",
        },
      ],
    },
    {
      heading: "Making the data work",
      body: "The decisions that mattered most were unglamorous ones. I trained a convolutional neural network to classify traits such as hair color, eye color and skin tone, and quickly saw that labeling every image by hand would not scale. So I designed a confidence-guided workflow: label a small seed set by hand, train a small model, let it label a larger set, manually review only the cases it was unsure about, and feed those corrections back into training. Later, while curating recommendations, I found a structural flaw in how our JSON data was organized and rebuilt it around overlapping tags and attribute combinations, so that very different people received sensible results.",
    },
    {
      heading: "Coverage is a question of fairness",
      body: "Because the product makes suggestions about people's faces, I came to see data coverage as a question of fairness as much as accuracy. I used population research to check which kinds of users were under-represented, filtered out combinations that no real person has, and audited how our labeling choices changed what people were recommended.",
    },
    {
      heading: "Quality is part of leading",
      body: "On a team of two, there is no one else to catch what you miss. Before launch I tested the recommendation logic, the controls, and the edge cases systematically. That taught me that ownership includes quality, not just features.",
    },
    {
      heading: "The same habits, elsewhere",
      body: "Chess and mathematics train the habit behind all of this: look several moves ahead and justify every step. I reached a peak rating of 2100 on Chess.com, in the top 0.5% of players worldwide. I also study for the Putnam competition on my own, working through proof techniques such as contradiction, induction and the pigeonhole principle, and I have extended that into linear algebra and introductory quantum computing.",
    },
    {
      heading: "Listening first",
      body: "Technology is not the only way I try to help. As a certified Active Listener on 7 Cups, I hold one-to-one text conversations with five or more people every week. It is the opposite discipline to programming, because the answer is never mine to give. It has made me a better engineer: the hardest part of building for people is listening first.",
    },
  ] satisfies StoryBlock[],
} as const;

/** The platform paragraph needs live course counts, so the page fills them in. */
export function describePlatform(courses: number, lessons: number): string {
  return (
    `I created and lead ProCoder Learning, a free site where anyone can study ${courses} courses and ${lessons} lessons, ` +
    "from networks and Linux to Python, algorithms, DevOps and machine learning. Each lesson reads as an article or presents as slides, " +
    "and progress stays in the learner's own browser, so there are no accounts and no personal data collected. " +
    "I use AI tools to help build and draft it, and I keep improving it as I learn."
  );
}

export const recognition: Fact[] = [
  { title: "President's List", detail: "Delaware County Community College", meta: "Grades 11 and 12" },
  { title: "Phi Theta Kappa", detail: "International honor society", meta: "Grades 11 and 12" },
  { title: "AP Scholar", detail: "National recognition", meta: "Grade 10" },
  { title: "College Board National Recognition Program", meta: "Grade 11" },
  { title: "First published author at my school in India", meta: "Grade 9" },
];

export const academics: Fact[] = [
  { title: "Downingtown High School West", detail: "Graduating in 2027" },
  {
    title: "Delaware County Community College",
    detail: "Dual enrollment, working toward an Associate of Science in Mathematics and Natural Science",
  },
  { title: "College coursework", detail: "Statistics, Introduction to C++, General Chemistry, College Physics" },
  { title: "Independent study", detail: "Putnam and Beyond, linear algebra, introductory quantum computing" },
  { title: "Languages", detail: "English, Tamil, Telugu" },
];

export const toolbox: string[] = [
  "Python",
  "JavaScript",
  "HTML and CSS",
  "C++",
  "Convolutional neural networks",
  "Data scraping and labeling",
  "JSON data design",
  "Kaggle",
  "Linear algebra",
];

export const closing = {
  plan: "I plan to study computer science and applied mathematics, and to keep building things that are useful to real people.",
  invitation: "If you would like to talk about my work, I would be glad to hear from you.",
} as const;
