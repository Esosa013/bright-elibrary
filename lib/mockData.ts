export type Book = {
  id: string;
  title: string;
  author: string;
  section: string;
  cover: string;
  pdf: string;
  description: string;
  textContent: string;
};

export const mockUsers = [
  { name: "Bright Chibuikem Obiegbu",matric: "BHU/22/04/05/0026", password: "password123" },
  { matric: "BHU/21/03/01/0007", password: "library" }
];

export const mockBooks: Book[] = [
  // ===== TECHNOLOGY & COMPUTER SCIENCE =====
  {
    id: "1",
    title: "Introduction to Computer Science",
    author: "Bingham Press",
    section: "Technology",
    cover: "/covers/compsci.png",
    pdf: "/pdfs/computer-science.pdf",
    description: "Foundational concepts in computer science.",
    textContent: "Computer science covers algorithms, programming, data structures, operating systems, and networks."
  },
  {
    id: "2",
    title: "Data Structures and Algorithms",
    author: "T. H. Cormen",
    section: "Technology",
    cover: "/covers/dsa.png",
    pdf: "/pdfs/dsa.pdf",
    description: "Efficient data handling and algorithm design.",
    textContent: "This book explains arrays, linked lists, trees, graphs, sorting, and searching algorithms."
  },
  {
    id: "3",
    title: "Software Engineering Principles",
    author: "Ian Sommerville",
    section: "Technology",
    cover: "/covers/software-engineering.png",
    pdf: "/pdfs/software-engineering.pdf",
    description: "Professional software development practices.",
    textContent: "Topics include requirements engineering, design patterns, testing, and maintenance."
  },
  {
    id: "4",
    title: "Database Systems",
    author: "Ramakrishnan & Gehrke",
    section: "Technology",
    cover: "/covers/database.png",
    pdf: "/pdfs/database.pdf",
    description: "Introduction to database design and SQL.",
    textContent: "Covers relational models, normalization, transactions, and database security."
  },

  // ===== ENGINEERING =====
  {
    id: "5",
    title: "Engineering Mathematics",
    author: "K. A. Stroud",
    section: "Engineering",
    cover: "/covers/engineering-maths.png",
    pdf: "/pdfs/engineering-maths.pdf",
    description: "Mathematical tools for engineers.",
    textContent: "Includes calculus, differential equations, matrices, and complex numbers."
  },
  {
    id: "6",
    title: "Electrical Circuit Analysis",
    author: "William H. Hayt",
    section: "Engineering",
    cover: "/covers/circuits.png",
    pdf: "/pdfs/circuits.pdf",
    description: "Fundamentals of electrical circuits.",
    textContent: "Focuses on Ohm’s law, Kirchhoff’s laws, AC and DC circuits."
  },

  // ===== NATURAL SCIENCES =====
  {
    id: "7",
    title: "General Physics",
    author: "Serway & Jewett",
    section: "Science",
    cover: "/covers/physics.png",
    pdf: "/pdfs/physics.pdf",
    description: "Core concepts of physics.",
    textContent: "Covers mechanics, thermodynamics, waves, electricity, and magnetism."
  },
  {
    id: "8",
    title: "Organic Chemistry",
    author: "Paula Yurkanis Bruice",
    section: "Science",
    cover: "/covers/organic-chem.png",
    pdf: "/pdfs/organic-chem.pdf",
    description: "Structure and reactions of organic compounds.",
    textContent: "Introduces hydrocarbons, functional groups, and reaction mechanisms."
  },
  {
    id: "9",
    title: "Cell Biology",
    author: "Alberts et al.",
    section: "Science",
    cover: "/covers/cell-biology.png",
    pdf: "/pdfs/cell-biology.pdf",
    description: "Study of cell structure and function.",
    textContent: "Explains cell membranes, organelles, cell division, and signaling."
  },

  // ===== MEDICAL & HEALTH SCIENCES =====
  {
    id: "10",
    title: "Human Anatomy",
    author: "Gray’s Anatomy",
    section: "Medicine",
    cover: "/covers/anatomy.png",
    pdf: "/pdfs/anatomy.pdf",
    description: "Detailed study of the human body.",
    textContent: "Describes skeletal, muscular, nervous, and circulatory systems."
  },
  {
    id: "11",
    title: "Physiology for Health Sciences",
    author: "Linda S. Costanzo",
    section: "Medicine",
    cover: "/covers/physiology.png",
    pdf: "/pdfs/physiology.pdf",
    description: "How body systems function.",
    textContent: "Covers cardiovascular, respiratory, renal, and endocrine systems."
  },

  // ===== LAW =====
  {
    id: "12",
    title: "Introduction to Nigerian Law",
    author: "A. O. Obilade",
    section: "Law",
    cover: "/covers/nigerian-law.png",
    pdf: "/pdfs/nigerian-law.pdf",
    description: "Overview of Nigerian legal system.",
    textContent: "Discusses sources of law, courts, and constitutional development."
  },
  {
    id: "13",
    title: "Constitutional Law",
    author: "B. O. Nwabueze",
    section: "Law",
    cover: "/covers/constitutional-law.png",
    pdf: "/pdfs/constitutional-law.pdf",
    description: "Principles of constitutional governance.",
    textContent: "Explores separation of powers, rule of law, and fundamental rights."
  },

  // ===== SOCIAL SCIENCES =====
  {
    id: "14",
    title: "Principles of Economics",
    author: "N. Gregory Mankiw",
    section: "Economics",
    cover: "/covers/economics.png",
    pdf: "/pdfs/economics.pdf",
    description: "Introduction to micro and macroeconomics.",
    textContent: "Covers supply and demand, inflation, unemployment, and fiscal policy."
  },
  {
    id: "15",
    title: "Sociology: A Global Introduction",
    author: "John Macionis",
    section: "Sociology",
    cover: "/covers/sociology.png",
    pdf: "/pdfs/sociology.pdf",
    description: "Understanding society and social behavior.",
    textContent: "Discusses culture, socialization, institutions, and inequality."
  },
  {
    id: "16",
    title: "Political Science Concepts",
    author: "Andrew Heywood",
    section: "Political Science",
    cover: "/covers/political-science.png",
    pdf: "/pdfs/political-science.pdf",
    description: "Foundations of political theory.",
    textContent: "Covers power, democracy, ideologies, and governance."
  },

  // ===== MANAGEMENT & BUSINESS =====
  {
    id: "17",
    title: "Principles of Management",
    author: "Peter Drucker",
    section: "Management",
    cover: "/covers/management.png",
    pdf: "/pdfs/management.pdf",
    description: "Core management practices.",
    textContent: "Explains planning, organizing, leadership, and control."
  },
  {
    id: "18",
    title: "Financial Accounting",
    author: "Weygandt et al.",
    section: "Accounting",
    cover: "/covers/accounting.png",
    pdf: "/pdfs/accounting.pdf",
    description: "Basics of accounting and financial statements.",
    textContent: "Introduces assets, liabilities, equity, and income statements."
  },

  // ===== HUMANITIES =====
  {
    id: "19",
    title: "African History Essentials",
    author: "Dr. Ade Musa",
    section: "History",
    cover: "/covers/african-history.png",
    pdf: "/pdfs/african-history.pdf",
    description: "Survey of African civilizations.",
    textContent: "Covers pre-colonial states, colonialism, and independence movements."
  },
  {
    id: "20",
    title: "World History",
    author: "Norman Davies",
    section: "History",
    cover: "/covers/world-history.png",
    pdf: "/pdfs/world-history.pdf",
    description: "A global historical overview.",
    textContent: "Explores civilizations from ancient to modern times."
  },

  // ===== EDUCATION & GENERAL STUDIES =====
  {
    id: "21",
    title: "Research Methodology",
    author: "C. R. Kothari",
    section: "Education",
    cover: "/covers/research-methods.png",
    pdf: "/pdfs/research-methods.pdf",
    description: "Methods of academic research.",
    textContent: "Covers qualitative and quantitative research, sampling, and data analysis."
  },
  {
    id: "22",
    title: "Use of English",
    author: "J. B. Heaton",
    section: "General Studies",
    cover: "/covers/use-of-english.png",
    pdf: "/pdfs/use-of-english.pdf",
    description: "English language skills for university students.",
    textContent: "Focuses on grammar, comprehension, and academic writing."
  },

  // ===== EXTRA (to reach ~30) =====
  {
    id: "23",
    title: "Introduction to Psychology",
    author: "David Myers",
    section: "Psychology",
    cover: "/covers/psychology.png",
    pdf: "/pdfs/psychology.pdf",
    description: "Understanding human behavior.",
    textContent: "Covers cognition, emotion, personality, and mental health."
  },
  {
    id: "24",
    title: "Environmental Science",
    author: "G. Tyler Miller",
    section: "Science",
    cover: "/covers/environmental-science.png",
    pdf: "/pdfs/environmental-science.pdf",
    description: "Human interaction with the environment.",
    textContent: "Explores ecosystems, climate change, and sustainability."
  },
  {
    id: "25",
    title: "Statistics for Scientists",
    author: "Ronald E. Walpole",
    section: "Science",
    cover: "/covers/statistics.png",
    pdf: "/pdfs/statistics.pdf",
    description: "Statistical methods for research.",
    textContent: "Introduces probability, distributions, hypothesis testing, and regression."
  }
];

