/* =====================================================================
   EDUCATION: one { ... } block per school/degree, newest first.
   coursework is optional; if present it appears as a "Coursework" toggle.

   To add a semester, copy one { term: ..., courses: [...] } block.
   Courses are text in quotes, separated by commas.
   ===================================================================== */
window.SITE = window.SITE || {};   // leave this line as it is

SITE.education = [
    {
        school: "IIIT Hyderabad",
        when: "Jul 2023 – Present",
        degree: "Dual degree, B.Tech + MS in Computer Science & Engineering",
        score: "9.26",
        scoreLabel: "CGPA",
        coursework: [
            {
                term: "Semester 1",
                courses: [
                    "Computer Programming",
                    "Digital Systems & Microcontrollers",
                    "Discrete Mathematics",
                    "Real Analysis"
                ]
            },
            {
                term: "Semester 2",
                courses: [
                    "Data Structures & Algorithms",
                    "Computer System Organization",
                    "Internet of Things",
                    "Intro to Software Systems",
                    "Linear Algebra"
                ]
            },
            {
                term: "Semester 3",
                courses: [
                    "Operating Systems & Networks",
                    "Algorithm Analysis & Design",
                    "Automata Theory",
                    "Probability & Statistics",
                    "Data & Applications",
                    "Embedded Systems Workshop",
                    "Science I"
                ]
            },
            {
                term: "Semester 4",
                courses: [
                    "Design & Analysis of Software Systems",
                    "Machine, Data & Learning",
                    "Intro to Coding Theory",
                    "Intro to Quantum Information & Computing",
                    "Intro to Brain & Cognition",
                    "Intro to Human Sciences",
                    "Science II"
                ]
            },
            {
                term: "Semester 5",
                courses: [
                    "Principles of Programming Languages",
                    "Statistical Methods in AI",
                    "Environmental Science & Technology",
                    "Chemistry Topics for Engineers",
                    "Work, Entrepreneurship and Technology in Contemporary Societies"
                ]
            },
            {
                term: "Semester 6",
                courses: [
                    "Compilers",
                    "Software Engineering",
                    "Intro to NLP",
                    "Behavioral Research: Statistical Methods",
                    "Intro to Philosophy of Technology"
                ]
            },
            {
                term: "Semester 7",
                courses: [
                    "Distributed Systems",
                    "Quantum Materials and Devices",
                    "Environmental Humanities",
                    "Basics of Ethics",
                    "Technical Writing Workshop"
                ]
            }
            // Semesters with no courses listed are hidden on the page.
        ]
    },
    {
        school: "Innocent Hearts School, Jalandhar",
        when: "2021 – 2023",
        degree: "Class XII (CBSE): PCM, English & Informatics Practices",
        score: "94%"
    },
    {
        school: "Innocent Hearts School, Jalandhar",
        when: "2021",
        degree: "Class X (CBSE)",
        score: "93%"
    }
];
