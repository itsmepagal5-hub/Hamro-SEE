import { Subject, Chapter, Formula, PastPaper, QuizQuestion, GpaSubject, StudyGroup, Doubt } from "./types";

export const SUBJECTS_DATA: Subject[] = [
  {
    id: "science",
    name: "Science",
    progress: 80,
    completedChapters: 16,
    totalChapters: 20,
    themeColor: "text-amber-500",
    accentColor: "bg-amber-500",
    icon: "Biotech",
    iconBg: "bg-amber-50",
    details: "Compulsory Science & Technology",
  },
  {
    id: "math",
    name: "Mathematics",
    progress: 30,
    completedChapters: 6,
    totalChapters: 20,
    themeColor: "text-emerald-500",
    accentColor: "bg-emerald-500",
    icon: "Calculate",
    iconBg: "bg-emerald-50",
    details: "Compulsory Mathematics",
  },
  {
    id: "english",
    name: "English",
    progress: 62,
    completedChapters: 11,
    totalChapters: 18,
    themeColor: "text-blue-500",
    accentColor: "bg-blue-500",
    icon: "Language",
    iconBg: "bg-blue-50",
    details: "Compulsory English",
  },
  {
    id: "nepali",
    name: "Nepali",
    progress: 45,
    completedChapters: 9,
    totalChapters: 20,
    themeColor: "text-red-500",
    accentColor: "bg-red-500",
    icon: "BookOpen",
    iconBg: "bg-red-50",
    details: "Compulsory Nepali (compulsory)",
  },
  {
    id: "optional-math",
    name: "Optional Math",
    progress: 15,
    completedChapters: 3,
    totalChapters: 20,
    themeColor: "text-purple-500",
    accentColor: "bg-purple-500",
    icon: "Functions",
    iconBg: "bg-purple-50",
    details: "Optional Mathematics",
  },
  {
    id: "computer",
    name: "Computer",
    progress: 55,
    completedChapters: 11,
    totalChapters: 20,
    themeColor: "text-cyan-500",
    accentColor: "bg-cyan-500",
    icon: "Computer",
    iconBg: "bg-cyan-50",
    details: "Computer Science (Elective)",
  },
  {
    id: "social",
    name: "Social Studies",
    progress: 42,
    completedChapters: 8,
    totalChapters: 19,
    themeColor: "text-pink-500",
    accentColor: "bg-pink-500",
    icon: "Public",
    iconBg: "bg-pink-50",
    details: "Compulsory Social Studies",
  }
];

export const CHAPTERS_DATA: Record<string, Chapter[]> = {
  science: [
    {
      id: "force",
      name: "Force",
      category: "PHYSICS",
      important: true,
      description: "Gravity, Weight, and Free Fall. Key equations: F = G*(m1*m2)/d^2.",
      questionsCount: 12,
      videosCount: 4,
      progress: 80,
    },
    {
      id: "pressure",
      name: "Pressure",
      category: "PHYSICS",
      important: true,
      description: "Pascal's Law, Archimedes' Principle, and Upthrust. P = F/A, P = h*d*g.",
      questionsCount: 8,
      videosCount: 3,
      progress: 15,
    },
    {
      id: "energy",
      name: "Energy",
      category: "PHYSICS",
      important: false,
      description: "Renewable Sources and Conservation. Kinetic Energy = 0.5*m*v^2.",
      questionsCount: 10,
      videosCount: 5,
      progress: 0,
    },
    {
      id: "heat",
      name: "Heat",
      category: "PHYSICS",
      important: true,
      description: "Specific Heat Capacity and Thermometry. Q = m*s*dT.",
      questionsCount: 15,
      videosCount: 2,
      progress: 0,
    },
    {
      id: "light",
      name: "Light",
      category: "PHYSICS",
      important: true,
      description: "Lenses, Refraction of Light, and Eye Defects.",
      questionsCount: 14,
      videosCount: 3,
      progress: 30,
    },
    {
      id: "classification",
      name: "Classification of Elements",
      category: "CHEMISTRY",
      important: true,
      description: "Mendeleev's and Modern Periodic Tables. Shells, subshells, electronic configs.",
      questionsCount: 16,
      videosCount: 4,
      progress: 90,
    },
    {
      id: "chem-reaction",
      name: "Chemical Reaction",
      category: "CHEMISTRY",
      important: true,
      description: "Types of reactions, word equations, and balanced chemical equations.",
      questionsCount: 11,
      videosCount: 3,
      progress: 50,
    },
    {
      id: "heredity",
      name: "Heredity & Evolution",
      category: "BIOLOGY",
      important: true,
      description: "Mendel's Laws of Inheritance, monohybrid and dihybrid cross.",
      questionsCount: 18,
      videosCount: 6,
      progress: 95,
    }
  ],
  math: [
    {
      id: "trigonometry-basics",
      name: "Trigonometry Basics",
      category: "TRIGONOMETRY",
      important: true,
      description: "Trigonometric ratios, sine, cosine, tangent relations.",
      questionsCount: 14,
      videosCount: 3,
      progress: 30,
    },
    {
      id: "pythagoras",
      name: "Pythagorean Identities",
      category: "TRIGONOMETRY",
      important: true,
      description: "Exploring mathematical relations in right-angle triangles.",
      questionsCount: 10,
      videosCount: 2,
      progress: 10,
    },
    {
      id: "algebra",
      name: "Indices & Equations",
      category: "ALGEBRA",
      important: true,
      description: "Laws of indices, quadratic equations, and verbal problems.",
      questionsCount: 22,
      videosCount: 5,
      progress: 40,
    },
    {
      id: "geometry",
      name: "Area of Triangles and Quadrilaterals",
      category: "MATH",
      important: true,
      description: "Theorems regarding area equality on the same base and between parallel lines.",
      questionsCount: 15,
      videosCount: 4,
      progress: 20,
    }
  ]
};

export const FORMULAS_DATA: Formula[] = [
  {
    id: "pythagorean",
    name: "Pythagorean Theorem",
    category: "Math - Geometry",
    formulaText: "a² + b² = c²",
    description: "In a right-angled triangle, the square of the hypotenuse side is equal to the sum of squares of the other two sides.",
    application: "Used heavily in height and distance problems, vectors, and coordinate geometry calculations.",
    example: "If base (a) = 3cm and perpendicular (b) = 4cm, then c² = 3² + 4² = 25. Hypotenuse (c) = 5cm.",
    subject: "math",
  },
  {
    id: "newtons-second",
    name: "Newton's Second Law",
    category: "Physics - Force",
    formulaText: "F = m × a",
    description: "The force applied to an object is equal to the mass of the object multiplied by its acceleration. It is a vector quantity.",
    application: "Used to solve numerical questions relating to gravity, sliding resistance, and rocket thrust.",
    example: "Calculate force to accelerate a 5kg mass at 2m/s²: F = 5kg * 2m/s² = 10 Newtons.",
    subject: "science",
  },
  {
    id: "boyles-law",
    name: "Boyle's Law",
    category: "Chem - Gas Laws",
    formulaText: "P₁V₁ = P₂V₂",
    description: "At a constant temperature, the pressure of a given mass of gas is inversely proportional to its volume.",
    application: "Explains how air compressors, spray cans, and standard respiration function under varying volumes.",
    example: "If 10L of gas at 1 atm is compressed to 5L, new pressure is P₂ = (1 * 10) / 5 = 2 atm.",
    subject: "science",
  },
  {
    id: "universal-gravitation",
    name: "Universal Gravitation Law",
    category: "Physics - Force",
    formulaText: "F = G × (m₁ × m₂) / d²",
    description: "Every mass attracts every other mass in the universe with a force proportional to the product of their masses and inversely proportional to the square of the distance between their centers.",
    application: "Primary formula for numerical questions regarding Earth's gravity, weight change on Jupiter, and orbital calculations.",
    example: "G = 6.67 × 10^-11 N m²/kg². If distance d is doubled, the attractive force is reduced to 1/4th of its original value.",
    subject: "science",
  },
  {
    id: "pascal-law",
    name: "Pascal's Law",
    category: "Physics - Pressure",
    formulaText: "P₁ = P₂  =>  F₁ / A₁ = F₂ / A₂",
    description: "Pressure exerted anywhere in a confined incompressible fluid is transmitted equally in all directions throughout the fluid.",
    application: "Formulates the working principles of hydraulic lifts, hydraulic brakes, and jack presses.",
    example: "If area A₂ is 10 times A₁, applying a 50N force on A₁ results in a lifting force of 500N on A₂.",
    subject: "science",
  },
  {
    id: "liquid-pressure",
    name: "Liquid Pressure Formula",
    category: "Physics - Pressure",
    formulaText: "P = h × d × g",
    description: "Pressure at a point inside a liquid of uniform density depends on depth, density of liquid, and acceleration due to gravity.",
    application: "Used to compute dam wall thickener requirements and upthrust buoyancy values.",
    example: "At depth 10m in water (d=1000, g=9.8): P = 10 * 1000 * 9.8 = 98,000 Pascals (Pa).",
    subject: "science",
  }
];

export const PAST_PAPERS_DATA: PastPaper[] = [
  {
    id: "paper-2080-math",
    year: 2080,
    subject: "Mathematics Compulsory",
    fullMarks: 100,
    time: "3 Hrs",
    solved: true,
    type: "Solved"
  },
  {
    id: "paper-2080-science",
    year: 2080,
    subject: "Science & Technology",
    fullMarks: 75,
    time: "2:15 Hrs",
    solved: false,
    type: "Unsolved"
  },
  {
    id: "paper-2079-english",
    year: 2079,
    subject: "English Compulsory",
    fullMarks: 75,
    time: "2:15 Hrs",
    solved: true,
    type: "Solved"
  },
  {
    id: "paper-2079-math",
    year: 2079,
    subject: "Mathematics Compulsory",
    fullMarks: 100,
    time: "3 Hrs",
    solved: false,
    type: "Unsolved"
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    subject: "MATHEMATICS",
    text: "If the area of a circle is 154 square cm, what is its circumference? (Take π = 22/7)",
    options: ["22 cm", "44 cm", "66 cm", "88 cm"],
    correctAnswer: 1, // 44 cm
    points: 150,
    badge: "Math Whiz",
    badgeReason: "You perfectly solved a core circular geometry question!"
  },
  {
    id: "q2",
    subject: "SCIENCE",
    text: "If Earth compresses to half its radius without losing mass, what happens to acceleration due to gravity (g) at its surface?",
    options: ["Halved", "Unchanged", "Doubled", "Quadrupled"],
    correctAnswer: 3, // Quadrupled (g is inversely proportional to R^2)
    points: 200,
    badge: "Newton Junior",
    badgeReason: "Superb! You understand how planetary size affects local gravity."
  },
  {
    id: "q3",
    subject: "SCIENCE",
    text: "Which of the following organic compounds is primary constituent in Liquefied Petroleum Gas (LPG) used in households in Nepal?",
    options: ["Methane", "Butane", "Ethene", "Methanol"],
    correctAnswer: 1, // Butane
    points: 150,
    badge: "Carbon Master",
    badgeReason: "Excellent hydrocarbon knowledge!"
  },
  {
    id: "q4",
    subject: "ENGLISH",
    text: "Identify the correct active transformation: 'The textbook was edited by Aryan.'",
    options: [
      "Aryan edits the textbook.",
      "Aryan was editing the textbook.",
      "Aryan edited the textbook.",
      "Aryan has edited the textbook."
    ],
    correctAnswer: 2, // Aryan edited the textbook
    points: 100,
    badge: "Grammar Guru",
    badgeReason: "Flawless active/passive transformation!"
  },
  {
    id: "q5",
    subject: "SCIENCE",
    text: "An object is placed at 15cm distance in front of a convex lens of focal length 10cm. What is the nature of the image formed?",
    options: [
      "Virtual and Erect",
      "Real and Inverted, Magnified",
      "Real and Inverted, Diminished",
      "No image is formed"
    ],
    correctAnswer: 1, // Real and Inverted, Magnified
    points: 250,
    badge: "Optics Wizard",
    badgeReason: "Perfect focal position and ray trace analysis!"
  }
];

export const STUDY_GROUPS_DATA: StudyGroup[] = [
  {
    id: "science-wizards",
    name: "Science Wizards",
    membersCount: "2.4k Members",
    description: "Discuss physics, chemistry, and biology doubts for SEE 2081 with reference answer checks.",
    tags: ["Physics", "Chemistry", "Biology"],
    joined: false,
    subject: "science"
  },
  {
    id: "math-masters",
    name: "Math Masters",
    membersCount: "3.1k Members",
    description: "Solve complex geometry theorems, indices, and share compulsory and optional Math shortcuts.",
    tags: ["Algebra", "Geometry", "Trig"],
    joined: true,
    subject: "math"
  },
  {
    id: "english-eloquent",
    name: "English Eloquence",
    membersCount: "1.8k Members",
    description: "Practice active/passive voices, reporting speech, essay drafts and gain vocabulary.",
    tags: ["Grammar", "Composition"],
    joined: false,
    subject: "english"
  }
];

export const DOUBTS_DATA: Doubt[] = [
  {
    id: "d1",
    title: "Ohm's Law numericals explanation regarding combined parallel circuits",
    replies: 15,
    groupName: "Science Wizards",
    color: "#3b82f6"
  },
  {
    id: "d2",
    title: "Proving theorem: area of triangle is half of parallelogram on same base",
    replies: 32,
    groupName: "Math Masters",
    color: "#ef4444"
  },
  {
    id: "d3",
    title: "Difference between reporting speech with 'said to' vs 'told'",
    replies: 8,
    groupName: "English Eloquence",
    color: "#10b981"
  }
];

export const INITIAL_GPA_SUBJECTS: GpaSubject[] = [
  { id: "nep", name: "Nepali", creditHour: 4.0, currentGrade: "B+", targetGrade: "A", icon: "BookOpen" },
  { id: "eng", name: "English", creditHour: 4.0, currentGrade: "A", targetGrade: "A+", icon: "Language" },
  { id: "mat", name: "Mathematics", creditHour: 4.0, currentGrade: "B+", targetGrade: "A+", icon: "Calculate" },
  { id: "sci", name: "Science", creditHour: 4.0, currentGrade: "A", targetGrade: "A", icon: "Biotech" },
  { id: "opt", name: "Optional Math", creditHour: 4.0, currentGrade: "B", targetGrade: "A", icon: "Functions" },
  { id: "soc", name: "Social Studies", creditHour: 4.0, currentGrade: "B+", targetGrade: "A", icon: "Public" },
  { id: "com", name: "Computer", creditHour: 2.0, currentGrade: "A", targetGrade: "A+", icon: "Computer" }
];

export const PRACTICE_PROMPTS = [
  {
    id: "p1",
    question: "Explain Newton's Second Law of Motion.",
    textbookAnswer: "Newton's second law of motion states that the rate of change of momentum of a body is directly proportional to the applied force and takes place in the direction in which the force acts. Expressed mathematically as F = m * a where F is force, m is mass, and a is acceleration.",
    sampleDraft: "Newton's second law says that the force on an object is equal to its mass times its speed. The speed is constant if no force is applied."
  },
  {
    id: "p2",
    question: "State Archimedes' Principle.",
    textbookAnswer: "Archimedes' principle states that when a body is partially or completely immersed in a liquid at rest, it experiences an upward force (upthrust) which is equal to the weight of the liquid displaced by it.",
    sampleDraft: "Archimedes' principle states that an object immersed in a fluid experiences upthrust which is equal to its own weight instead of the weight of fluid displaced."
  },
  {
    id: "p3",
    question: "State Pascal's Law of liquid pressure.",
    textbookAnswer: "Pascal's law states that when pressure is applied to a confined liquid, it is transmitted equally and undiminished in all directions throughout the liquid and acts at right angles to the surface of the containing vessel.",
    sampleDraft: "Pascal's law says liquid pressure is equal everywhere inside the tube when pushed."
  }
];
