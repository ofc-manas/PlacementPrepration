export interface Company {
  id: string;
  name: string;
  initials: string;
  color: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  rounds: string[];
  questions: string[];
}

export const companies: Company[] = [
  { id: 'tcs', name: 'TCS', initials: 'TCS', color: '#0066CC', difficulty: 'Easy', rounds: ['Online Assessment', 'Technical Interview', 'HR Interview'], questions: ['Explain OOPS concepts with examples', 'What is polymorphism? Types?', 'Write a program to reverse a string', 'Difference between abstract class and interface', 'Explain normalization in DBMS'] },
  { id: 'infosys', name: 'Infosys', initials: 'INF', color: '#007CC3', difficulty: 'Easy', rounds: ['InfyTQ Assessment', 'Technical Round', 'HR Round'], questions: ['Write a program to find factorial using recursion', 'What is a deadlock? How to prevent it?', 'Explain TCP/IP model layers', 'What is virtual memory?', 'Difference between process and thread'] },
  { id: 'wipro', name: 'Wipro', initials: 'WIP', color: '#0D2B70', difficulty: 'Easy', rounds: ['WILP Test', 'Essay Writing', 'HR Interview'], questions: ['What are design patterns? Give examples', 'Explain client-server architecture', 'What is cloud computing?', 'Write a program to check if a number is prime', 'Explain agile methodology'] },
  { id: 'amazon', name: 'Amazon', initials: 'AMZ', color: '#FF9900', difficulty: 'Hard', rounds: ['Online Assessment', 'Phone Screen', '4-5 Onsite Loops', 'Bar Raiser'], questions: ['Design a URL shortener like bit.ly', 'Implement LRU Cache from scratch', 'Find the kth largest element in a stream', "Design Amazon's recommendation system", 'Serialize and deserialize a binary tree'] },
  { id: 'google', name: 'Google', initials: 'GOO', color: '#4285F4', difficulty: 'Hard', rounds: ['Phone Screens (2)', 'Onsite (4-5 rounds)', 'Hiring Committee'], questions: ['Design Google Search autocomplete', 'Find all permutations of a string', 'Implement a distributed key-value store', 'Regular expression matching with . and *', 'Design a distributed file system'] },
  { id: 'microsoft', name: 'Microsoft', initials: 'MSF', color: '#00A4EF', difficulty: 'Hard', rounds: ['Online Assessment', 'Phone Screen', '4-5 Onsite Rounds', 'As-Appropriate'], questions: ['Clone a linked list with random pointers', 'Design a parking lot system', 'Find the median of two sorted arrays', 'Implement a trie data structure', 'Design Azure Blob Storage'] },
];

export interface TopicResource {
  id: string;
  name: string;
  points: string[];
}

export const topicResources: TopicResource[] = [
  { id: 'sd', name: 'System Design', points: ['Learn scalability: horizontal vs vertical scaling', 'Understand CAP theorem and its implications', 'Study load balancing algorithms (Round Robin, Least Connections)', 'Master caching strategies: CDN, Redis, Memcached', 'Practice designing: URL shortener, Instagram, WhatsApp'] },
  { id: 'oops', name: 'OOPs', points: ['Master 4 pillars: Encapsulation, Abstraction, Inheritance, Polymorphism', 'Understand SOLID principles and why they matter', 'Learn design patterns: Singleton, Factory, Observer, Strategy', 'Practice implementing abstract classes vs interfaces', 'Understand method overloading vs overriding with examples'] },
  { id: 'dbms', name: 'DBMS', points: ['Master SQL: JOINs, subqueries, window functions, indexes', 'Understand normalization forms (1NF, 2NF, 3NF, BCNF)', 'Study transactions: ACID properties and isolation levels', 'Learn about B-trees, B+ trees for indexing', 'Understand NoSQL databases and when to use them'] },
  { id: 'os', name: 'Operating Systems', points: ['Understand process scheduling algorithms (FCFS, SJF, Round Robin)', 'Master deadlock conditions, prevention, and detection', 'Learn memory management: paging, segmentation, virtual memory', 'Study inter-process communication mechanisms', 'Understand file systems and I/O management'] },
  { id: 'cn', name: 'Computer Networks', points: ['Master OSI model vs TCP/IP model - all layers with protocols', 'Understand TCP vs UDP, 3-way handshake, flow control', 'Learn HTTP/HTTPS, REST APIs, WebSockets', 'Study DNS resolution process and ARP protocol', 'Understand subnetting, CIDR notation, routing algorithms'] },
];

export const hrQuestions: string[] = [
  'Tell me about yourself',
  'What are your strengths and weaknesses?',
  'Why do you want to join our company?',
  'Where do you see yourself in 5 years?',
  'How do you handle pressure and tight deadlines?',
  'Describe a challenging situation and how you resolved it',
  'What motivates you in your work?',
  'Tell us about a time you worked in a team',
  'How do you prioritize tasks when you have multiple deadlines?',
  'What is your biggest achievement so far?',
  'Why should we hire you over other candidates?',
  'Are you comfortable with relocation or travel?',
  'What do you know about our company?',
  'How do you handle criticism or feedback?',
  'Describe your ideal work environment',
  'What is your expected salary?',
  'Are you comfortable working with tight deadlines?',
  'Tell me about a time you showed leadership',
  'How do you stay updated with the latest technology trends?',
  'Do you have any questions for us?',
];

export const resumeTemplates = [
  { id: 'ats', name: 'ATS-Friendly Resume', description: 'Optimized for Applicant Tracking Systems with clean formatting and keyword-rich sections.', color: '#10B981' },
  { id: 'creative', name: 'Creative Resume', description: 'Modern design with visual hierarchy, ideal for product and design roles.', color: '#3B82F6' },
  { id: 'minimal', name: 'Minimal Resume', description: 'Clean, one-page format that highlights your most important achievements.', color: '#F59E0B' },
];
