/* =====================================================================
   ABOUT EXTRAS: the "Currently" block and the quick facts in About.

   currently: what you're up to right now (shown as "What I'm up to").
   Update it every month or so and change "updated". Items with an empty text ("") are hidden; if all are
   empty the whole block is hidden.

   facts: short facts shown as small chips under your intro.

   icon can be: "logic", "learn", "book", "ball", "chess", "pin", "planet",
   "code", "star", "music", "camera"
   ===================================================================== */
window.SITE = window.SITE || {};   // leave this line as it is

SITE.currently = {
    title: "What I'm up to",
    updated: "Dec 2026",
    items: [
        { icon: "logic",  label: "Researching", text: "formal methods and software verification" },
        { icon: "learn",  label: "Learning",    text: "" },   // e.g. "Lean 4"
        { icon: "book",   label: "Reading",     text: "" },   // a book or paper
    ]
};

SITE.facts = [
    // e.g. { icon: "pin", text: "Jalandhar → Hyderabad" }
];
