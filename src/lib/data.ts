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
    slug: "skyline-hikes",
    title: "Skyline Hikes",
    difficulty: "Medium",
    tag: "Two Pointers",
    time: "20 min",
    summary:
      "Pick two ridge camps so the valley area between them is maximized.",
    statement:
      "You are given the heights of ridges along a trail. Choose two different indices i < j. The score is min(height[i], height[j]) * (j - i). Return the maximum possible score.",
    inputFormat:
      "The first line contains n. The second line contains n space-separated integers for the ridge heights.",
    outputFormat: "Output a single integer: the maximum score.",
    constraints: ["1 <= n <= 200000", "0 <= height[i] <= 1e9"],
    sampleInput: "9\n1 8 6 2 5 4 8 3 7",
    sampleOutput: "49"
  },
  {
    slug: "budget-relay",
    title: "Budget Relay",
    difficulty: "Easy",
    tag: "Prefix Sum",
    time: "15 min",
    summary:
      "Find the shortest streak of days that hits a target spend.",
    statement:
      "You are given daily costs and a target T. Find the minimum length of a contiguous segment whose sum is at least T. Return 0 if no such segment exists.",
    inputFormat:
      "The first line contains n and T. The second line contains n space-separated integers.",
    outputFormat:
      "Output a single integer: the length of the shortest segment, or 0 if impossible.",
    constraints: ["1 <= n <= 200000", "1 <= T <= 1e9", "0 <= costs[i] <= 1e9"],
    sampleInput: "6 11\n1 2 3 4 5 1",
    sampleOutput: "3"
  },
  {
    slug: "signal-relay",
    title: "Signal Relay",
    difficulty: "Hard",
    tag: "Graph",
    time: "45 min",
    summary:
      "Broadcast from a source node and compute hop counts to every station.",
    statement:
      "Given a directed graph and a starting node s, compute the minimum number of edges needed to reach every node. Output -1 for nodes that cannot be reached.",
    inputFormat:
      "The first line contains n, m, and s. The next m lines each contain two integers u v representing a directed edge u -> v.",
    outputFormat:
      "Output n space-separated integers. The i-th integer is the minimum number of edges from s to i, or -1 if unreachable.",
    constraints: ["1 <= n <= 200000", "0 <= m <= 300000"],
    sampleInput: "5 5 1\n1 2\n1 3\n3 4\n2 4\n4 5",
    sampleOutput: "0 1 1 2 3"
  },
  {
    slug: "time-capsule",
    title: "Time Capsule",
    difficulty: "Medium",
    tag: "Dynamic Programming",
    time: "35 min",
    summary:
      "Pick non-adjacent artifacts to maximize total value.",
    statement:
      "You are given values of artifacts laid out in a line. You may collect any artifacts as long as you never take two adjacent ones. Return the maximum total value you can collect.",
    inputFormat:
      "The first line contains n. The second line contains n space-separated integers.",
    outputFormat: "Output a single integer: the maximum total value.",
    constraints: ["1 <= n <= 200000", "0 <= value[i] <= 1e9"],
    sampleInput: "6\n2 7 9 3 1 4",
    sampleOutput: "15"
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
