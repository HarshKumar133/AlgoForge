module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/app/not-found.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/not-found.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/components/Badge.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Badge",
    ()=>Badge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function Badge({ label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70",
        children: label
    }, void 0, false, {
        fileName: "[project]/src/components/Badge.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/lib/data.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "communityHighlights",
    ()=>communityHighlights,
    "courseDetails",
    ()=>courseDetails,
    "courses",
    ()=>courses,
    "events",
    ()=>events,
    "lessonPlaylists",
    ()=>lessonPlaylists,
    "paths",
    ()=>paths,
    "pricing",
    ()=>pricing,
    "problems",
    ()=>problems,
    "stats",
    ()=>stats,
    "testimonials",
    ()=>testimonials
]);
const stats = [
    {
        value: "160+",
        label: "DSA lessons"
    },
    {
        value: "420",
        label: "Interactive drills"
    },
    {
        value: "38",
        label: "Signature patterns"
    },
    {
        value: "12",
        label: "Mock interviews"
    }
];
const paths = [
    {
        title: "DSA Foundations",
        description: "Build intuition for arrays, recursion, and complexity analysis.",
        length: "6 weeks",
        focus: [
            "Python",
            "Java",
            "C++"
        ],
        outcomes: "Reliable fundamentals for any language."
    },
    {
        title: "Pattern Sprint",
        description: "Master two pointers, sliding window, and greedy strategies.",
        length: "5 weeks",
        focus: [
            "Python",
            "Java",
            "C++"
        ],
        outcomes: "Solve 80% of interview questions faster."
    },
    {
        title: "Advanced Algorithms",
        description: "Graphs, dynamic programming, and optimization techniques.",
        length: "8 weeks",
        focus: [
            "Python",
            "Java",
            "C++"
        ],
        outcomes: "Tackle senior-level algorithm problems."
    }
];
const courses = [
    {
        slug: "arrays-and-strings",
        title: "Arrays & Strings Lab",
        level: "Beginner",
        lessons: 18,
        duration: "4h 20m",
        tags: [
            "Python",
            "Java",
            "C++"
        ],
        summary: "From slicing to prefix tricks, the staple toolkit for linear data."
    },
    {
        slug: "two-pointer-playbook",
        title: "Two-Pointer Playbook",
        level: "Intermediate",
        lessons: 14,
        duration: "3h 10m",
        tags: [
            "Python",
            "Java",
            "C++"
        ],
        summary: "Shrink, stretch, and sweep through arrays with confidence."
    },
    {
        slug: "graph-navigation",
        title: "Graph Navigation",
        level: "Intermediate",
        lessons: 20,
        duration: "5h 40m",
        tags: [
            "Python",
            "Java",
            "C++"
        ],
        summary: "BFS, DFS, and shortest-path algorithms with tracing."
    },
    {
        slug: "dynamic-programming",
        title: "Dynamic Programming Studio",
        level: "Advanced",
        lessons: 22,
        duration: "6h 05m",
        tags: [
            "Python",
            "Java",
            "C++"
        ],
        summary: "Memoization, tabulation, and DP patterns you can reuse."
    }
];
const courseDetails = {
    "arrays-and-strings": {
        headline: "Build muscle memory for the most common data structures.",
        instructor: "Aanya Rao",
        focus: [
            "Python",
            "Java",
            "C++"
        ],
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
        focus: [
            "Python",
            "Java",
            "C++"
        ],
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
        focus: [
            "Python",
            "Java",
            "C++"
        ],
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
        focus: [
            "Python",
            "Java",
            "C++"
        ],
        modules: [
            "State design",
            "Transitions",
            "Optimization",
            "Interview sets"
        ]
    }
};
const lessonPlaylists = [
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
const problems = [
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
const events = [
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
const pricing = [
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
const testimonials = [
    {
        name: "Priya S.",
        role: "Backend Engineer",
        quote: "The trace-first lessons made DP click in a way tutorials never did."
    },
    {
        name: "Logan R.",
        role: "New Grad",
        quote: "I went from blanking to confidently narrating solutions in two weeks."
    },
    {
        name: "Mei L.",
        role: "SWE Intern",
        quote: "The problem bank is curated perfectly for interview prep."
    }
];
const communityHighlights = [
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
}),
"[project]/src/app/problems/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProblemsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Badge$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Badge.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Button.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-rsc] (ecmascript)");
;
;
;
;
function ProblemsPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto max-w-6xl space-y-10 px-6 py-14",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-end justify-between gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Badge$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Badge"], {
                                label: "Problem Bank"
                            }, void 0, false, {
                                fileName: "[project]/src/app/problems/page.tsx",
                                lineNumber: 10,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-4xl font-semibold",
                                children: "Daily drills built from real interviews."
                            }, void 0, false, {
                                fileName: "[project]/src/app/problems/page.tsx",
                                lineNumber: 11,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "max-w-2xl text-white/70",
                                children: "Each problem includes multi-language solutions, trace replays, and structured hints."
                            }, void 0, false, {
                                fileName: "[project]/src/app/problems/page.tsx",
                                lineNumber: 12,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/problems/page.tsx",
                        lineNumber: 9,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Button"], {
                        href: "/pricing",
                        label: "Unlock All",
                        variant: "primary"
                    }, void 0, false, {
                        fileName: "[project]/src/app/problems/page.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/problems/page.tsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-4",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["problems"].map((problem, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "glass card-sheen flex flex-wrap items-center justify-between gap-4 rounded-3xl px-6 py-4 shadow-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-xs uppercase tracking-[0.2em] text-white/50",
                                        children: [
                                            "Problem ",
                                            index + 1
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/problems/page.tsx",
                                        lineNumber: 25,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mt-2 text-2xl font-semibold",
                                        children: problem.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/problems/page.tsx",
                                        lineNumber: 28,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-2 flex flex-wrap gap-3 text-xs text-white/60",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded-full bg-white/10 px-3 py-1",
                                                children: problem.tag
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/problems/page.tsx",
                                                lineNumber: 30,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded-full bg-white/10 px-3 py-1",
                                                children: problem.time
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/problems/page.tsx",
                                                lineNumber: 31,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/problems/page.tsx",
                                        lineNumber: 29,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/problems/page.tsx",
                                lineNumber: 24,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70",
                                        children: problem.difficulty
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/problems/page.tsx",
                                        lineNumber: 35,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Button"], {
                                        href: "/learn/two-pointers-warmup",
                                        label: "Start",
                                        variant: "outline"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/problems/page.tsx",
                                        lineNumber: 38,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/problems/page.tsx",
                                lineNumber: 34,
                                columnNumber: 13
                            }, this)
                        ]
                    }, problem.title, true, {
                        fileName: "[project]/src/app/problems/page.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/problems/page.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/problems/page.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/problems/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/problems/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__5a269a10._.js.map