/* =====================================================================
   PROFILE: your name, intro, photo, résumé, email, links and About text.

   Text can use simple formatting:
     **bold**      *italic*      [link text](https://example.com)
   ===================================================================== */
window.SITE = window.SITE || {};   // leave this line as it is

SITE.profile = {
    name: "Hardik Chadha",

    // Small line above your name
    tagline: "Dual degree, B.Tech + MS in CSE · IIIT Hyderabad",

    // One line under your name
    intro: "Undergraduate researcher at SERC, IIIT Hyderabad, working on *formal methods, software testing and verification*.",

    photo: "media/My_Picture.jpeg",
    resume: "media/Resume.pdf",
    email: "hardik.chadha@research.iiit.ac.in",

    // All links appear in the Contact section.
    // showInHero: true  → also shown at the top next to the Résumé / Email buttons.
    // A link with an empty url ("") is hidden.
    links: [
        { label: "GitHub",       url: "https://github.com/Hardik1106",                          showInHero: true },
        { label: "LinkedIn",     url: "https://www.linkedin.com/in/hardik-chadha-876338266/",   showInHero: true },
        { label: "SERC profile", url: "https://serc.iiit.ac.in/people/hardik-chadha/",         showInHero: true }
    ],

    // About section: one entry per paragraph
    about: [
        "I'm a dual-degree (B.Tech + MS) Computer Science student at IIIT Hyderabad, interested in a simple question: how do we know a program really does what it's meant to do?",
        "As AI agents get better at writing code, the hard part is shifting from writing programs to trusting them. That's why I work on **formal methods and verification**: using logic, specifications and rigorous testing to show that software behaves correctly, especially where bugs are hardest to spot, such as in concurrent programs.",
        "Outside research, I'm a sports person at heart. I've played table tennis for Punjab at the national level, chess is how I unwind, and space is the rabbit hole I keep falling back into."
    ]
};
