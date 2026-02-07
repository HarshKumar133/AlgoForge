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
        slug: "skyline-hikes",
        title: "Skyline Hikes",
        difficulty: "Medium",
        tag: "Two Pointers",
        time: "20 min",
        summary: "Pick two ridge camps so the valley area between them is maximized.",
        statement: "You are given the heights of ridges along a trail. Choose two different indices i < j. The score is min(height[i], height[j]) * (j - i). Return the maximum possible score.",
        inputFormat: "The first line contains n. The second line contains n space-separated integers for the ridge heights.",
        outputFormat: "Output a single integer: the maximum score.",
        constraints: [
            "1 <= n <= 200000",
            "0 <= height[i] <= 1e9"
        ],
        samples: [
            {
                label: "Sample 1",
                input: "9\n1 8 6 2 5 4 8 3 7",
                output: "49"
            },
            {
                label: "Sample 2",
                input: "2\n1 1",
                output: "1"
            }
        ],
        starterCode: {
            Python: `# Skyline Hikes\nimport sys\n\n\ndef max_score(heights):\n    # TODO: implement\n    return 0\n\n\ndef solve(data):\n    it = iter(data)\n    n = int(next(it))\n    heights = [int(next(it)) for _ in range(n)]\n    return max_score(heights)\n\n\ndef main():\n    data = sys.stdin.read().strip().split()\n    if not data:\n        return\n    result = solve(data)\n    sys.stdout.write(str(result))\n\n\nif __name__ == \"__main__\":\n    main()\n`,
            Java: `// Skyline Hikes\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        FastScanner fs = new FastScanner(System.in);\n        List<Long> data = new ArrayList<>();\n        while (fs.hasNext()) {\n            data.add(fs.nextLong());\n        }\n        if (data.isEmpty()) return;\n        String result = solve(data);\n        System.out.print(result);\n    }\n\n    static String solve(List<Long> data) {\n        int n = data.get(0).intValue();\n        long[] heights = new long[n];\n        for (int i = 0; i < n; i++) {\n            heights[i] = data.get(i + 1);\n        }\n        long ans = maxScore(heights);\n        return String.valueOf(ans);\n    }\n\n    static long maxScore(long[] heights) {\n        // TODO: implement\n        return 0L;\n    }\n\n    static class FastScanner {\n        private final InputStream in;\n        private final byte[] buffer = new byte[1 << 16];\n        private int ptr = 0, len = 0;\n\n        FastScanner(InputStream in) {\n            this.in = in;\n        }\n\n        boolean hasNext() throws IOException {\n            skipWhitespace();\n            return ptr < len || in.available() > 0;\n        }\n\n        String next() throws IOException {\n            StringBuilder sb = new StringBuilder();\n            int c;\n            while ((c = read()) != -1 && !Character.isWhitespace(c)) {\n                sb.append((char) c);\n            }\n            return sb.toString();\n        }\n\n        long nextLong() throws IOException {\n            return Long.parseLong(next());\n        }\n\n        private void skipWhitespace() throws IOException {\n            int c;\n            while ((c = read()) != -1 && Character.isWhitespace(c)) {\n                // skip\n            }\n            if (c != -1) {\n                ptr--;\n            }\n        }\n\n        private int read() throws IOException {\n            if (ptr >= len) {\n                len = in.read(buffer);\n                ptr = 0;\n                if (len <= 0) return -1;\n            }\n            return buffer[ptr++];\n        }\n    }\n}\n`,
            "C++": `// Skyline Hikes\n#include <bits/stdc++.h>\nusing namespace std;\n\nlong long maxScore(const vector<long long>& heights) {\n    // TODO: implement\n    return 0;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    vector<long long> data;\n    long long x;\n    while (cin >> x) {\n        data.push_back(x);\n    }\n    if (data.empty()) return 0;\n    int n = static_cast<int>(data[0]);\n    vector<long long> heights;\n    heights.reserve(n);\n    for (int i = 0; i < n; i++) {\n        heights.push_back(data[i + 1]);\n    }\n    cout << maxScore(heights);\n    return 0;\n}\n`
        }
    },
    {
        slug: "budget-relay",
        title: "Budget Relay",
        difficulty: "Easy",
        tag: "Prefix Sum",
        time: "15 min",
        summary: "Find the shortest streak of days that hits a target spend.",
        statement: "You are given daily costs and a target T. Find the minimum length of a contiguous segment whose sum is at least T. Return 0 if no such segment exists.",
        inputFormat: "The first line contains n and T. The second line contains n space-separated integers.",
        outputFormat: "Output a single integer: the length of the shortest segment, or 0 if impossible.",
        constraints: [
            "1 <= n <= 200000",
            "1 <= T <= 1e9",
            "0 <= costs[i] <= 1e9"
        ],
        samples: [
            {
                label: "Sample 1",
                input: "6 11\n1 2 3 4 5 1",
                output: "3"
            },
            {
                label: "Sample 2",
                input: "3 100\n1 2 3",
                output: "0"
            }
        ],
        starterCode: {
            Python: `# Budget Relay\nimport sys\n\n\ndef min_length(costs, target):\n    # TODO: implement\n    return 0\n\n\ndef solve(data):\n    it = iter(data)\n    n = int(next(it))\n    target = int(next(it))\n    costs = [int(next(it)) for _ in range(n)]\n    return min_length(costs, target)\n\n\ndef main():\n    data = sys.stdin.read().strip().split()\n    if not data:\n        return\n    result = solve(data)\n    sys.stdout.write(str(result))\n\n\nif __name__ == \"__main__\":\n    main()\n`,
            Java: `// Budget Relay\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        FastScanner fs = new FastScanner(System.in);\n        List<Long> data = new ArrayList<>();\n        while (fs.hasNext()) {\n            data.add(fs.nextLong());\n        }\n        if (data.isEmpty()) return;\n        String result = solve(data);\n        System.out.print(result);\n    }\n\n    static String solve(List<Long> data) {\n        int n = data.get(0).intValue();\n        long target = data.get(1);\n        long[] costs = new long[n];\n        for (int i = 0; i < n; i++) {\n            costs[i] = data.get(i + 2);\n        }\n        int ans = minLength(costs, target);\n        return String.valueOf(ans);\n    }\n\n    static int minLength(long[] costs, long target) {\n        // TODO: implement\n        return 0;\n    }\n\n    static class FastScanner {\n        private final InputStream in;\n        private final byte[] buffer = new byte[1 << 16];\n        private int ptr = 0, len = 0;\n\n        FastScanner(InputStream in) {\n            this.in = in;\n        }\n\n        boolean hasNext() throws IOException {\n            skipWhitespace();\n            return ptr < len || in.available() > 0;\n        }\n\n        String next() throws IOException {\n            StringBuilder sb = new StringBuilder();\n            int c;\n            while ((c = read()) != -1 && !Character.isWhitespace(c)) {\n                sb.append((char) c);\n            }\n            return sb.toString();\n        }\n\n        long nextLong() throws IOException {\n            return Long.parseLong(next());\n        }\n\n        private void skipWhitespace() throws IOException {\n            int c;\n            while ((c = read()) != -1 && Character.isWhitespace(c)) {\n                // skip\n            }\n            if (c != -1) {\n                ptr--;\n            }\n        }\n\n        private int read() throws IOException {\n            if (ptr >= len) {\n                len = in.read(buffer);\n                ptr = 0;\n                if (len <= 0) return -1;\n            }\n            return buffer[ptr++];\n        }\n    }\n}\n`,
            "C++": `// Budget Relay\n#include <bits/stdc++.h>\nusing namespace std;\n\nint minLength(const vector<long long>& costs, long long target) {\n    // TODO: implement\n    return 0;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    vector<long long> data;\n    long long x;\n    while (cin >> x) {\n        data.push_back(x);\n    }\n    if (data.empty()) return 0;\n    int n = static_cast<int>(data[0]);\n    long long target = data[1];\n    vector<long long> costs;\n    costs.reserve(n);\n    for (int i = 0; i < n; i++) {\n        costs.push_back(data[i + 2]);\n    }\n    cout << minLength(costs, target);\n    return 0;\n}\n`
        }
    },
    {
        slug: "signal-relay",
        title: "Signal Relay",
        difficulty: "Hard",
        tag: "Graph",
        time: "45 min",
        summary: "Broadcast from a source node and compute hop counts to every station.",
        statement: "Given a directed graph and a starting node s, compute the minimum number of edges needed to reach every node. Output -1 for nodes that cannot be reached.",
        inputFormat: "The first line contains n, m, and s. The next m lines each contain two integers u v representing a directed edge u -> v.",
        outputFormat: "Output n space-separated integers. The i-th integer is the minimum number of edges from s to i, or -1 if unreachable.",
        constraints: [
            "1 <= n <= 200000",
            "0 <= m <= 300000"
        ],
        samples: [
            {
                label: "Sample 1",
                input: "5 5 1\n1 2\n1 3\n3 4\n2 4\n4 5",
                output: "0 1 1 2 3"
            },
            {
                label: "Sample 2",
                input: "4 2 1\n1 2\n3 4",
                output: "0 1 -1 -1"
            }
        ],
        starterCode: {
            Python: `# Signal Relay\nimport sys\nfrom collections import deque\n\n\ndef shortest_hops(n, edges, start):\n    # TODO: implement\n    return [-1] * (n + 1)\n\n\ndef solve(data):\n    it = iter(data)\n    n = int(next(it))\n    m = int(next(it))\n    start = int(next(it))\n    edges = []\n    for _ in range(m):\n        u = int(next(it))\n        v = int(next(it))\n        edges.append((u, v))\n    dist = shortest_hops(n, edges, start)\n    return \" \".join(str(dist[i]) for i in range(1, n + 1))\n\n\ndef main():\n    data = sys.stdin.read().strip().split()\n    if not data:\n        return\n    result = solve(data)\n    sys.stdout.write(str(result))\n\n\nif __name__ == \"__main__\":\n    main()\n`,
            Java: `// Signal Relay\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        FastScanner fs = new FastScanner(System.in);\n        List<Long> data = new ArrayList<>();\n        while (fs.hasNext()) {\n            data.add(fs.nextLong());\n        }\n        if (data.isEmpty()) return;\n        String result = solve(data);\n        System.out.print(result);\n    }\n\n    static String solve(List<Long> data) {\n        int idx = 0;\n        int n = data.get(idx++).intValue();\n        int m = data.get(idx++).intValue();\n        int start = data.get(idx++).intValue();\n        int[] from = new int[m];\n        int[] to = new int[m];\n        for (int i = 0; i < m; i++) {\n            from[i] = data.get(idx++).intValue();\n            to[i] = data.get(idx++).intValue();\n        }\n        int[] dist = shortestHops(n, from, to, start);\n        StringBuilder sb = new StringBuilder();\n        for (int i = 1; i <= n; i++) {\n            if (i > 1) sb.append(\" \");\n            sb.append(dist[i]);\n        }\n        return sb.toString();\n    }\n\n    static int[] shortestHops(int n, int[] from, int[] to, int start) {\n        // TODO: implement\n        int[] dist = new int[n + 1];\n        Arrays.fill(dist, -1);\n        return dist;\n    }\n\n    static class FastScanner {\n        private final InputStream in;\n        private final byte[] buffer = new byte[1 << 16];\n        private int ptr = 0, len = 0;\n\n        FastScanner(InputStream in) {\n            this.in = in;\n        }\n\n        boolean hasNext() throws IOException {\n            skipWhitespace();\n            return ptr < len || in.available() > 0;\n        }\n\n        String next() throws IOException {\n            StringBuilder sb = new StringBuilder();\n            int c;\n            while ((c = read()) != -1 && !Character.isWhitespace(c)) {\n                sb.append((char) c);\n            }\n            return sb.toString();\n        }\n\n        long nextLong() throws IOException {\n            return Long.parseLong(next());\n        }\n\n        private void skipWhitespace() throws IOException {\n            int c;\n            while ((c = read()) != -1 && Character.isWhitespace(c)) {\n                // skip\n            }\n            if (c != -1) {\n                ptr--;\n            }\n        }\n\n        private int read() throws IOException {\n            if (ptr >= len) {\n                len = in.read(buffer);\n                ptr = 0;\n                if (len <= 0) return -1;\n            }\n            return buffer[ptr++];\n        }\n    }\n}\n`,
            "C++": `// Signal Relay\n#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> shortestHops(int n, const vector<pair<int,int>>& edges, int start) {\n    // TODO: implement\n    return vector<int>(n + 1, -1);\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    vector<long long> data;\n    long long x;\n    while (cin >> x) {\n        data.push_back(x);\n    }\n    if (data.empty()) return 0;\n    int idx = 0;\n    int n = static_cast<int>(data[idx++]);\n    int m = static_cast<int>(data[idx++]);\n    int start = static_cast<int>(data[idx++]);\n    vector<pair<int,int>> edges;\n    edges.reserve(m);\n    for (int i = 0; i < m; i++) {\n        int u = static_cast<int>(data[idx++]);\n        int v = static_cast<int>(data[idx++]);\n        edges.push_back({u, v});\n    }\n    vector<int> dist = shortestHops(n, edges, start);\n    for (int i = 1; i <= n; i++) {\n        if (i > 1) cout << \" \";\n        cout << dist[i];\n    }\n    return 0;\n}\n`
        }
    },
    {
        slug: "time-capsule",
        title: "Time Capsule",
        difficulty: "Medium",
        tag: "Dynamic Programming",
        time: "35 min",
        summary: "Pick non-adjacent artifacts to maximize total value.",
        statement: "You are given values of artifacts laid out in a line. You may collect any artifacts as long as you never take two adjacent ones. Return the maximum total value you can collect.",
        inputFormat: "The first line contains n. The second line contains n space-separated integers.",
        outputFormat: "Output a single integer: the maximum total value.",
        constraints: [
            "1 <= n <= 200000",
            "0 <= value[i] <= 1e9"
        ],
        samples: [
            {
                label: "Sample 1",
                input: "6\n2 7 9 3 1 4",
                output: "15"
            },
            {
                label: "Sample 2",
                input: "4\n3 2 5 10",
                output: "13"
            }
        ],
        starterCode: {
            Python: `# Time Capsule\nimport sys\n\n\ndef max_value(values):\n    # TODO: implement\n    return 0\n\n\ndef solve(data):\n    it = iter(data)\n    n = int(next(it))\n    values = [int(next(it)) for _ in range(n)]\n    return max_value(values)\n\n\ndef main():\n    data = sys.stdin.read().strip().split()\n    if not data:\n        return\n    result = solve(data)\n    sys.stdout.write(str(result))\n\n\nif __name__ == \"__main__\":\n    main()\n`,
            Java: `// Time Capsule\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        FastScanner fs = new FastScanner(System.in);\n        List<Long> data = new ArrayList<>();\n        while (fs.hasNext()) {\n            data.add(fs.nextLong());\n        }\n        if (data.isEmpty()) return;\n        String result = solve(data);\n        System.out.print(result);\n    }\n\n    static String solve(List<Long> data) {\n        int n = data.get(0).intValue();\n        long[] values = new long[n];\n        for (int i = 0; i < n; i++) {\n            values[i] = data.get(i + 1);\n        }\n        long ans = maxValue(values);\n        return String.valueOf(ans);\n    }\n\n    static long maxValue(long[] values) {\n        // TODO: implement\n        return 0L;\n    }\n\n    static class FastScanner {\n        private final InputStream in;\n        private final byte[] buffer = new byte[1 << 16];\n        private int ptr = 0, len = 0;\n\n        FastScanner(InputStream in) {\n            this.in = in;\n        }\n\n        boolean hasNext() throws IOException {\n            skipWhitespace();\n            return ptr < len || in.available() > 0;\n        }\n\n        String next() throws IOException {\n            StringBuilder sb = new StringBuilder();\n            int c;\n            while ((c = read()) != -1 && !Character.isWhitespace(c)) {\n                sb.append((char) c);\n            }\n            return sb.toString();\n        }\n\n        long nextLong() throws IOException {\n            return Long.parseLong(next());\n        }\n\n        private void skipWhitespace() throws IOException {\n            int c;\n            while ((c = read()) != -1 && Character.isWhitespace(c)) {\n                // skip\n            }\n            if (c != -1) {\n                ptr--;\n            }\n        }\n\n        private int read() throws IOException {\n            if (ptr >= len) {\n                len = in.read(buffer);\n                ptr = 0;\n                if (len <= 0) return -1;\n            }\n            return buffer[ptr++];\n        }\n    }\n}\n`,
            "C++": `// Time Capsule\n#include <bits/stdc++.h>\nusing namespace std;\n\nlong long maxValue(const vector<long long>& values) {\n    // TODO: implement\n    return 0;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    vector<long long> data;\n    long long x;\n    while (cin >> x) {\n        data.push_back(x);\n    }\n    if (data.empty()) return 0;\n    int n = static_cast<int>(data[0]);\n    vector<long long> values;\n    values.reserve(n);\n    for (int i = 0; i < n; i++) {\n        values.push_back(data[i + 1]);\n    }\n    cout << maxValue(values);\n    return 0;\n}\n`
        }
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
"[project]/src/app/dashboard/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DashboardPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Badge$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Badge.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Button.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-rsc] (ecmascript)");
;
;
;
;
;
function DashboardPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto max-w-6xl space-y-10 px-6 py-14",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center justify-between gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Badge$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Badge"], {
                                label: "Dashboard"
                            }, void 0, false, {
                                fileName: "[project]/src/app/dashboard/page.tsx",
                                lineNumber: 11,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-4xl font-semibold",
                                children: "Welcome back, Ada."
                            }, void 0, false, {
                                fileName: "[project]/src/app/dashboard/page.tsx",
                                lineNumber: 12,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "max-w-2xl text-white/70",
                                children: "Continue your DSA streak and review the latest mentor notes."
                            }, void 0, false, {
                                fileName: "[project]/src/app/dashboard/page.tsx",
                                lineNumber: 13,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/dashboard/page.tsx",
                        lineNumber: 10,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Button"], {
                        href: "/learn/two-pointers-warmup",
                        label: "Resume Lesson",
                        variant: "primary"
                    }, void 0, false, {
                        fileName: "[project]/src/app/dashboard/page.tsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/dashboard/page.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-6 lg:grid-cols-[1.2fr_0.8fr]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "glass rounded-3xl p-6 shadow-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-2xl font-semibold",
                                children: "Progress Overview"
                            }, void 0, false, {
                                fileName: "[project]/src/app/dashboard/page.tsx",
                                lineNumber: 22,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-5 grid gap-4 md:grid-cols-3",
                                children: [
                                    {
                                        label: "Lessons completed",
                                        value: "42"
                                    },
                                    {
                                        label: "Problems solved",
                                        value: "68"
                                    },
                                    {
                                        label: "Weekly streak",
                                        value: "5 days"
                                    }
                                ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-white/10 bg-white/5 px-4 py-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-2xl font-semibold text-white",
                                                children: item.value
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/dashboard/page.tsx",
                                                lineNumber: 33,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-2 text-xs uppercase tracking-[0.2em] text-white/50",
                                                children: item.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/dashboard/page.tsx",
                                                lineNumber: 34,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, item.label, true, {
                                        fileName: "[project]/src/app/dashboard/page.tsx",
                                        lineNumber: 29,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/dashboard/page.tsx",
                                lineNumber: 23,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-white/10 via-white/5 to-transparent px-5 py-4 text-sm text-white/70",
                                children: "Your next milestone: Finish the Graph Navigation course to unlock the Advanced Algorithms path."
                            }, void 0, false, {
                                fileName: "[project]/src/app/dashboard/page.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/dashboard/page.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "glass rounded-3xl p-6 shadow-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-semibold",
                                children: "Upcoming live sessions"
                            }, void 0, false, {
                                fileName: "[project]/src/app/dashboard/page.tsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4 grid gap-3",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["events"].map((event)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xs uppercase tracking-[0.2em] text-white/50",
                                                children: event.date
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/dashboard/page.tsx",
                                                lineNumber: 54,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-1 text-white/80",
                                                children: event.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/dashboard/page.tsx",
                                                lineNumber: 57,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, event.title, true, {
                                        fileName: "[project]/src/app/dashboard/page.tsx",
                                        lineNumber: 50,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/dashboard/page.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/dashboard/page.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/dashboard/page.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "glass rounded-3xl p-6 shadow-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-2xl font-semibold",
                        children: "Recommended drills"
                    }, void 0, false, {
                        fileName: "[project]/src/app/dashboard/page.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-5 grid gap-4 md:grid-cols-2",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["problems"].slice(0, 2).map((problem)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-xs uppercase tracking-[0.2em] text-white/50",
                                        children: problem.difficulty
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/dashboard/page.tsx",
                                        lineNumber: 72,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-2 text-lg font-semibold text-white",
                                        children: problem.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/dashboard/page.tsx",
                                        lineNumber: 75,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-2 text-white/70",
                                        children: [
                                            "Focus: ",
                                            problem.tag,
                                            " · Estimated ",
                                            problem.time
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/dashboard/page.tsx",
                                        lineNumber: 76,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: `/problems/${problem.slug}`,
                                        className: "mt-3 inline-flex text-electric",
                                        children: "Open runner →"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/dashboard/page.tsx",
                                        lineNumber: 79,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, problem.title, true, {
                                fileName: "[project]/src/app/dashboard/page.tsx",
                                lineNumber: 68,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/dashboard/page.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/dashboard/page.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/dashboard/page.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/dashboard/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/dashboard/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9fa562fa._.js.map