export type AptitudeTopic = 'Quantitative' | 'Logical' | 'Verbal' | 'DataInterpretation';

export interface AptitudeQuestion {
  id: string;
  topic: AptitudeTopic;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const aptitudeQuestions: AptitudeQuestion[] = [
  { id: 'qa1', topic: 'Quantitative', question: 'A train travels 360 km in 4 hours. What is its speed in m/s?', options: ['25 m/s', '30 m/s', '20 m/s', '35 m/s'], correct: 0, explanation: '360 km / 4 h = 90 km/h = 90 x (1000/3600) = 25 m/s' },
  { id: 'qa2', topic: 'Quantitative', question: 'What is 15% of 480?', options: ['62', '72', '68', '76'], correct: 1, explanation: '15/100 x 480 = 72' },
  { id: 'qa3', topic: 'Quantitative', question: 'The LCM of 12, 18, and 24 is:', options: ['36', '72', '48', '24'], correct: 1, explanation: 'LCM(12,18,24) = 72' },
  { id: 'qa4', topic: 'Quantitative', question: 'A shopkeeper sells an item at Rs.540 gaining 8%. What is the cost price?', options: ['Rs.480', 'Rs.500', 'Rs.490', 'Rs.510'], correct: 1, explanation: 'CP = 540 / 1.08 = 500' },
  { id: 'qa5', topic: 'Quantitative', question: 'If A:B = 3:5 and B:C = 2:3, then A:C = ?', options: ['2:5', '6:15', '2:3', '1:2'], correct: 1, explanation: 'A:B:C = 6:10:15, so A:C = 6:15 = 2:5' },

  { id: 'ql1', topic: 'Logical', question: 'Find the missing number: 2, 6, 12, 20, 30, __', options: ['42', '40', '44', '38'], correct: 0, explanation: 'Differences: 4, 6, 8, 10, 12 -> next = 30 + 12 = 42' },
  { id: 'ql2', topic: 'Logical', question: 'All roses are flowers. Some flowers fade quickly. Which conclusion follows?', options: ['All roses fade quickly', 'Some roses may fade quickly', 'No roses fade quickly', 'All flowers are roses'], correct: 1, explanation: 'We cannot say all roses fade, but some may since roses are flowers.' },
  { id: 'ql3', topic: 'Logical', question: 'A is the father of B. B is the sister of C. C is the mother of D. How is A related to D?', options: ['Maternal Grandfather', 'Paternal Grandfather', 'Uncle', 'Father'], correct: 1, explanation: 'A -> B (father), B sister of C -> A father of C, C mother of D -> A is paternal grandfather of D.' },
  { id: 'ql4', topic: 'Logical', question: 'If "MASTER" is coded as "OCUVGT", how is "SCHOOL" coded?', options: ['UEJQQN', 'TDIPPM', 'UEJQON', 'TDIPPL'], correct: 0, explanation: 'Each letter shifted by +2. S->U, C->E, H->J, O->Q, O->Q, L->N = UEJQQN' },
  { id: 'ql5', topic: 'Logical', question: 'Statement: "All birds can fly. Penguins are birds." Conclusion: "Penguins can fly." Is the conclusion:', options: ['Logically valid', 'Factually valid', 'Both', 'Neither'], correct: 0, explanation: 'The conclusion follows logically from the premises even though factually penguins cannot fly.' },

  { id: 'qv1', topic: 'Verbal', question: 'Choose the word most similar in meaning to "Eloquent":', options: ['Silent', 'Articulate', 'Confused', 'Hesitant'], correct: 1, explanation: 'Eloquent means fluent and persuasive in speaking - synonymous with Articulate.' },
  { id: 'qv2', topic: 'Verbal', question: 'Which sentence is grammatically correct?', options: ["She don't know the answer.", 'He have been working all day.', 'They are going to the market.', 'I is happy to meet you.'], correct: 2, explanation: '"They are going to the market" is the only grammatically correct sentence.' },
  { id: 'qv3', topic: 'Verbal', question: 'The antonym of "Benevolent" is:', options: ['Kind', 'Generous', 'Malevolent', 'Charitable'], correct: 2, explanation: 'Benevolent means kind; its antonym is malevolent (wishing evil).' },
  { id: 'qv4', topic: 'Verbal', question: 'Fill in the blank: "He was __ tired that he could not walk."', options: ['so', 'such', 'very', 'too'], correct: 0, explanation: '"So ... that" is the correct correlative construction.' },
  { id: 'qv5', topic: 'Verbal', question: 'Identify the correctly spelled word:', options: ['Accomodation', 'Accommodation', 'Acommodation', 'Accomadation'], correct: 1, explanation: '"Accommodation" is correct - double c, double m.' },

  { id: 'qd1', topic: 'DataInterpretation', question: "A company's revenue grew from Rs.50 lakh in 2022 to Rs.65 lakh in 2023. What is the percentage growth?", options: ['25%', '30%', '20%', '15%'], correct: 1, explanation: '(65-50)/50 x 100 = 30%' },
  { id: 'qd2', topic: 'DataInterpretation', question: 'In a pie chart, if a sector represents 90 degrees, what percentage of the total does it represent?', options: ['20%', '30%', '25%', '15%'], correct: 2, explanation: '90/360 x 100 = 25%' },
  { id: 'qd3', topic: 'DataInterpretation', question: 'Sales data: Q1=200, Q2=250, Q3=300, Q4=350 units. What is the average quarterly sales?', options: ['250', '275', '300', '325'], correct: 1, explanation: '(200+250+300+350)/4 = 1100/4 = 275' },
  { id: 'qd4', topic: 'DataInterpretation', question: 'If the ratio of male to female employees is 3:2 and total employees = 250, how many females are there?', options: ['100', '120', '150', '80'], correct: 0, explanation: 'Female = 2/5 x 250 = 100' },
  { id: 'qd5', topic: 'DataInterpretation', question: 'Profit margins: 2020=12%, 2021=15%, 2022=18%, 2023=21%. What is the trend?', options: ['Decreasing by 3% each year', 'Increasing by 3% each year', 'No clear pattern', 'Alternating increase/decrease'], correct: 1, explanation: 'The margins increase by exactly 3% each year: 12, 15, 18, 21.' },
];
