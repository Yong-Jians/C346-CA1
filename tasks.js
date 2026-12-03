const tasks = [
    {
        title: "High Priority",
        bg: ["#E64949", "#F5A3A3"],
        icon: "dot-circle",
        data: [
            { name: "Complete assignment", finished: false },
            { name: "Submit project", finished: false }
        ]
    },
    {
        title: "Medium Priority",
        bg: ["#E6A23C", "#F5D6A3"],
        icon: "clock",
        data: [
            { name: "Study React Native", finished: false },
            { name: "Review lecture notes", finished: false }
        ]
    },
    {
        title: "Low Priority",
        bg: ["#4CAF50", "#A5D6A7"],
        icon: "circle-check",
        data: [
            { name: "Organise workspace", finished: false },
            { name: "Read documentation", finished: false }
        ]
    }
];

export default tasks;