export const stats = [
  { value: "160+", label: "DSA lessons" },
  { value: "420", label: "Interactive drills" },
  { value: "38", label: "Signature patterns" },
  { value: "12", label: "Mock interviews" }
];

export const paths = [
  {
    title: "DSA Foundations",
    description: "Build intuition for arrays, recursion, and complexity analysis.",
    length: "6 weeks",
    focus: ["Python", "Java", "C++"],
    outcomes: "Reliable fundamentals for any language."
  },
  {
    title: "Pattern Sprint",
    description: "Master two pointers, sliding window, and greedy strategies.",
    length: "5 weeks",
    focus: ["Python", "Java", "C++"],
    outcomes: "Solve 80% of interview questions faster."
  },
  {
    title: "Advanced Algorithms",
    description: "Graphs, dynamic programming, and optimization techniques.",
    length: "8 weeks",
    focus: ["Python", "Java", "C++"],
    outcomes: "Tackle senior-level algorithm problems."
  }
];

export const courses = [
  {
    slug: "arrays-and-strings",
    title: "Arrays & Strings Lab",
    level: "Beginner",
    lessons: 18,
    duration: "4h 20m",
    tags: ["Python", "Java", "C++"],
    summary: "From slicing to prefix tricks, the staple toolkit for linear data."
  },
  {
    slug: "two-pointer-playbook",
    title: "Two-Pointer Playbook",
    level: "Intermediate",
    lessons: 14,
    duration: "3h 10m",
    tags: ["Python", "Java", "C++"],
    summary: "Shrink, stretch, and sweep through arrays with confidence."
  },
  {
    slug: "graph-navigation",
    title: "Graph Navigation",
    level: "Intermediate",
    lessons: 20,
    duration: "5h 40m",
    tags: ["Python", "Java", "C++"],
    summary: "BFS, DFS, and shortest-path algorithms with tracing."
  },
  {
    slug: "dynamic-programming",
    title: "Dynamic Programming Studio",
    level: "Advanced",
    lessons: 22,
    duration: "6h 05m",
    tags: ["Python", "Java", "C++"],
    summary: "Memoization, tabulation, and DP patterns you can reuse."
  }
];

export const courseDetails = {
  "arrays-and-strings": {
    headline: "Build muscle memory for the most common data structures.",
    instructor: "Aanya Rao",
    focus: ["Python", "Java", "C++"],
    modules: [
      "Array basics & complexity",
      "Prefix sums & difference arrays",
      "String scanning & hashing",
      "Pattern drills"
    ]
  },
  "two-pointer-playbook": {
    headline: "Sweep problems with deliberate pointer choreography.",
    instructor: "Mateo Alvarez",
    focus: ["Python", "Java", "C++"],
    modules: [
      "When to use two pointers",
      "Fast/slow and converge",
      "Partitioning routines",
      "Speed drills"
    ]
  },
  "graph-navigation": {
    headline: "Navigate graphs with clarity and visualization-first guidance.",
    instructor: "Sana Nilsson",
    focus: ["Python", "Java", "C++"],
    modules: [
      "Graph representations",
      "BFS + DFS in motion",
      "Topological sorting",
      "Shortest paths"
    ]
  },
  "dynamic-programming": {
    headline: "Demystify DP with reusable blueprints and visual traces.",
    instructor: "Jae Park",
    focus: ["Python", "Java", "C++"],
    modules: [
      "State design",
      "Transitions",
      "Optimization",
      "Interview sets"
    ]
  }
} as const;

export const lessonPlaylists = [
  {
    slug: "two-pointers-warmup",
    title: "Two Pointers Warmup",
    lessons: [
      "Intro to pointer states",
      "Expanding window",
      "Converging pairs",
      "Edge cases"
    ],
    codeSample: `def max_pair_sum(nums):\n    left, right = 0, len(nums) - 1\n    best = 0\n    while left < right:\n        total = nums[left] + nums[right]\n        best = max(best, total)\n        if nums[left] < nums[right]:\n            left += 1\n        else:\n            right -= 1\n    return best`
  },
  {
    slug: "graph-search-essentials",
    title: "Graph Search Essentials",
    lessons: [
      "Adjacency list build",
      "Breadth-first layers",
      "Depth-first stack",
      "Cycle detection"
    ],
    codeSample: `from collections import deque\n\ndef shortest_path(graph, start):\n    dist = {start: 0}\n    q = deque([start])\n    while q:\n        node = q.popleft()\n        for nxt in graph[node]:\n            if nxt not in dist:\n                dist[nxt] = dist[node] + 1\n                q.append(nxt)\n    return dist`
  }
];

export const problems = [
  {
    title: "Skyline Hikes",
    difficulty: "Medium",
    tag: "Two Pointers",
    time: "20 min"
  },
  {
    title: "Budget Relay",
    difficulty: "Easy",
    tag: "Prefix Sum",
    time: "15 min"
  },
  {
    title: "Signal Relay",
    difficulty: "Hard",
    tag: "Graph",
    time: "45 min"
  },
  {
    title: "Time Capsule",
    difficulty: "Medium",
    tag: "Dynamic Programming",
    time: "35 min"
  }
];

export const events = [
  {
    title: "Live DSA Trace Jam",
    date: "Feb 12",
    description: "Solve three problems together with real-time trace boards."
  },
  {
    title: "Mock Interview Circuit",
    date: "Feb 18",
    description: "Pair with mentors for 45-minute interview simulations."
  },
  {
    title: "Hiring Manager AMA",
    date: "Feb 24",
    description: "Hear how to talk through DSA in real interviews."
  }
];

export const pricing = [
  {
    name: "Starter",
    price: "$0",
    cadence: "Free forever",
    features: [
      "Access to 20 interactive lessons",
      "Weekly challenges",
      "Community channels"
    ]
  },
  {
    name: "Pro",
    price: "$29",
    cadence: "Per month",
    features: [
      "All lessons + paths",
      "Mock interviews",
      "Certificates",
      "Priority feedback"
    ]
  },
  {
    name: "Team",
    price: "$89",
    cadence: "Per seat / month",
    features: [
      "Analytics dashboard",
      "Custom cohorts",
      "Dedicated mentor"
    ]
  }
];

export const testimonials = [
  {
    name: "Priya S.",
    role: "Backend Engineer",
    quote:
      "The trace-first lessons made DP click in a way tutorials never did."
  },
  {
    name: "Logan R.",
    role: "New Grad",
    quote:
      "I went from blanking to confidently narrating solutions in two weeks."
  },
  {
    name: "Mei L.",
    role: "SWE Intern",
    quote: "The problem bank is curated perfectly for interview prep."
  }
];

export const communityHighlights = [
  {
    title: "Daily co-working",
    description: "Jump into rotating study pods led by mentors."
  },
  {
    title: "Code review clinics",
    description: "Get personalized feedback on your DSA explanations."
  },
  {
    title: "Career transitions",
    description: "Strategy sessions for switching stacks or levels."
  }
];
