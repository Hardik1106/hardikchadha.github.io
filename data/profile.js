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
        "I'm a dual-degree (B.Tech + MS) Computer Science student at IIIT Hyderabad, originally from Jalandhar, Punjab.",
        "Beyond computer science, I'm excited by science and technology more broadly, especially space.",
        "I also play table tennis, and have represented Punjab at the national level."
    ]
};
