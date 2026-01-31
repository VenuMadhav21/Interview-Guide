export const getQuestions = (role) => {
    const commonQuestions = [
        { text: "Tell me about yourself and your background.", keywords: ["experience", "years", "University", "graduated", "passion", "project", "work"] },
        { text: "What are your greatest strengths and weaknesses?", keywords: ["strength", "weakness", "communication", "team", "detail", "perfectionist", "hardworking", "learn"] },
    ];

    const roleQuestions = {
        "Software Engineer": [
            { text: "Explain the concept of Big O notation.", keywords: ["complexity", "time", "space", "algorithm", "scale", "input", "linear", "quadratic", "constant"] },
            { text: "What is the difference between TCP and UDP?", keywords: ["connection", "reliable", "unreliable", "speed", "packets", "handshake", "streaming", "game"] },
            { text: "How do you handle merge conflicts in Git?", keywords: ["pull", "merge", "branch", "conflict", "resolve", "code", "commit", "push"] },
            { text: "Describe a difficult bug you fixed.", keywords: ["debug", "log", "error", "trace", "fix", "solution", "root cause", "testing"] }
        ],
        "Product Manager": [
            { text: "How do you prioritize features?", keywords: ["impact", "effort", "users", "business", "value", "matrix", "roadmap", "stakeholders"] },
            { text: "Describe a time you said no to a stakeholder.", keywords: ["reason", "data", "priority", "scope", "resources", "alignment", "respect", "alternative"] },
            { text: "How do you measure the success of a product?", keywords: ["metrics", "kpi", "retention", "user", "engagement", "revenue", "churn", "adoption"] },
            { text: "Walk me through your roadmap planning process.", keywords: ["goal", "vision", "timeline", "milestone", "quarter", "sprint", "team", "feedback"] }
        ],
        "Data Scientist": [
            { text: "What is the difference between supervised and unsupervised learning?", keywords: ["label", "training", "data", "classification", "clustering", "regression", "target", "unknown"] },
            { text: "How do you handle missing data?", keywords: ["imputation", "mean", "median", "drop", "value", "feature", "dataset", "cleaning"] },
            { text: "Explain the bias-variance tradeoff.", keywords: ["overfitting", "underfitting", "model", "error", "noise", "complexity", "generalization", "balance"] },
            { text: "What metrics do you use to evaluate a model?", keywords: ["accuracy", "precision", "recall", "f1", "score", "auc", "roc", "confusion"] }
        ],
        "Marketing Specialist": [
            { text: "How do you measure ROI for a campaign?", keywords: ["return", "investment", "cost", "revenue", "profit", "conversion", "spend", "tracking"] },
            { text: "Describe a successful campaign you led.", keywords: ["goal", "target", "audience", "channel", "content", "result", "metric", "engagement"] },
            { text: "How do you handle negative feedback on social media?", keywords: ["respond", "empathy", "public", "private", "resolve", "brand", "reputation", "listen"] },
            { text: "What is your SEO strategy?", keywords: ["keyword", "content", "ranking", "search", "backlink", "optimization", "organic", "traffic"] }
        ]
    };

    const specific = roleQuestions[role] || roleQuestions["Software Engineer"];
    return [...commonQuestions, ...specific];
};
