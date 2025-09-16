import type { Module } from "@/types/lesson"

export const modules: Module[] = [
  {
    id: "fundamentals",
    title: "Debate Fundamentals",
    description: "Learn the basic structure, formats, and rules of formal debating",
    icon: "BookOpen",
    difficulty: "Beginner",
    gradeLevel: "Middle School",
    totalLessons: 8,
    totalXP: 800,
    lessons: [
      {
        id: "what-is-debate",
        title: "What is Debate?",
        type: "content",
        difficulty: "Beginner",
        gradeLevel: "Middle School",
        duration: 10,
        xpReward: 50,
        content: {
          text: "Debate is a structured argument where two or more parties present opposing viewpoints on a specific topic. It's a fundamental skill that helps develop critical thinking, public speaking, and analytical abilities.",
          keyPoints: [
            "Structured format with specific rules",
            "Two opposing sides: Affirmative and Negative",
            "Evidence-based arguments",
            "Time limits for speeches",
            "Judged on logic, evidence, and delivery",
          ],
        },
      },
      {
        id: "debate-structure",
        title: "Basic Debate Structure",
        type: "interactive",
        difficulty: "Beginner",
        gradeLevel: "Middle School",
        duration: 15,
        xpReward: 100,
        questions: [
          {
            id: "q1",
            question: "In a standard debate format, what comes after the opening statements?",
            options: ["Closing arguments", "Cross-examination", "Rebuttals", "Audience questions"],
            correct: 2,
            explanation:
              "After opening statements, debaters typically present rebuttals where they address and counter the opposing side's arguments before moving to cross-examination.",
          },
        ],
      },
      {
        id: "debate-formats",
        title: "Types of Debate Formats",
        type: "content",
        difficulty: "Beginner",
        gradeLevel: "Middle School",
        duration: 20,
        xpReward: 150,
        content: {
          text: "There are several popular debate formats, each with its own rules and structure:",
          keyPoints: [
            "Parliamentary Debate: British and American styles",
            "Policy Debate: Focus on government policy changes",
            "Lincoln-Douglas: Value-based philosophical debates",
            "Public Forum: Accessible format for general audiences",
            "Oxford Style: Traditional formal debate format",
          ],
        },
      },
    ],
  },
  {
    id: "arguments",
    title: "Argument Construction",
    description: "Master the art of building compelling arguments and effective rebuttals",
    icon: "Target",
    difficulty: "Intermediate",
    gradeLevel: "High School",
    totalLessons: 10,
    totalXP: 1200,
    lessons: [
      {
        id: "argument-structure",
        title: "Building Strong Arguments",
        type: "content",
        difficulty: "Intermediate",
        gradeLevel: "High School",
        duration: 15,
        xpReward: 100,
        content: {
          text: "A strong argument consists of a claim, evidence, and reasoning. The claim states your position, evidence supports it, and reasoning connects them.",
          keyPoints: [
            "Clear claim statement",
            "Relevant and credible evidence",
            "Logical reasoning that connects evidence to claim",
            "Anticipating counterarguments",
            "Using the AREEC structure: Assertion, Reasoning, Evidence, Example, Conclusion",
          ],
        },
      },
      {
        id: "effective-rebuttals",
        title: "Crafting Effective Rebuttals",
        type: "interactive",
        difficulty: "Intermediate",
        gradeLevel: "High School",
        duration: 20,
        xpReward: 150,
        questions: [
          {
            id: "q1",
            question: "What is the most effective way to start a rebuttal?",
            options: [
              "Immediately present new arguments",
              "Summarize your opponent's argument before addressing it",
              "Attack your opponent's credibility",
              "Change the subject to a stronger position",
            ],
            correct: 1,
            explanation:
              "Effective rebuttals begin by accurately summarizing the opponent's argument to demonstrate understanding before addressing its flaws or weaknesses.",
          },
        ],
      },
    ],
  },
  {
    id: "fallacies",
    title: "Logical Fallacies",
    description: "Learn to identify and avoid common logical fallacies in debates",
    icon: "AlertTriangle",
    difficulty: "Advanced",
    gradeLevel: "High School",
    totalLessons: 12,
    totalXP: 1500,
    lessons: [],
  },
]

export const getFallacies = () => {
  return [
    {
      id: "ad-hominem",
      name: "Ad Hominem",
      description: "Attacking the person instead of addressing their argument",
      example: '"You can\'t trust his economic policy because he cheated on his taxes."',
      detection: ["personal attack", "character", "trustworthiness", "instead of addressing"],
    },
    {
      id: "straw-man",
      name: "Straw Man",
      description: "Misrepresenting an opponent's argument to make it easier to attack",
      example: '"You support gun control, so you want to take away everyone\'s right to self-defense."',
      detection: ["misrepresent", "exaggerate", "distort", "not what I said"],
    },
    {
      id: "false-dichotomy",
      name: "False Dichotomy",
      description: "Presenting only two options when others exist",
      example: '"Either we cut education funding or we go bankrupt."',
      detection: ["either/or", "only two choices", "must choose", "no middle ground"],
    },
    {
      id: "slippery-slope",
      name: "Slippery Slope",
      description: "Arguing that one small step will inevitably lead to extreme consequences",
      example: '"If we allow same-sex marriage, next people will want to marry their pets."',
      detection: ["lead to", "next thing", "eventually", "down the road", "slippery slope"],
    },
    {
      id: "appeal-to-authority",
      name: "Appeal to Authority",
      description: "Using an authority figure's opinion as evidence, even when they're not an expert in the field",
      example: '"This celebrity says this diet works, so it must be effective."',
      detection: ["expert says", "according to", "trust me", "authority on"],
    },
  ]
}

export const getDebateMotions = (difficulty: string, gradeLevel: string) => {
  // Filter motions based on difficulty and grade level
  return [
    {
      id: "social-media",
      text: "This House believes that social media does more harm than good for teenagers",
      difficulty: "Beginner",
      gradeLevel: "Middle School",
      category: ["Technology", "Health", "Education"],
    },
    {
      id: "homework",
      text: "This House would ban homework for students under 12",
      difficulty: "Beginner",
      gradeLevel: "Middle School",
      category: ["Education", "Policy"],
    },
    {
      id: "climate",
      text: "This House believes that developed nations should pay climate reparations to developing nations",
      difficulty: "Intermediate",
      gradeLevel: "High School",
      category: ["Environment", "International Relations", "Economics"],
    },
    {
      id: "universal-income",
      text: "This House would implement a universal basic income",
      difficulty: "Advanced",
      gradeLevel: "High School",
      category: ["Economics", "Social Policy"],
    },
    {
      id: "ai-rights",
      text: "This House believes that artificial intelligence should be granted legal personhood",
      difficulty: "Expert",
      gradeLevel: "College",
      category: ["Technology", "Ethics", "Law"],
    },
  ]
}
