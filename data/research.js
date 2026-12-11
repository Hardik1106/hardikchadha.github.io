/* =====================================================================
   RESEARCH

   researchIntro: one line shown above the research entries ("" to hide).
   research: one { ... } block per project. featured: true highlights it.
   Empty fields ("") are hidden. Text can use **bold**, *italic*
   and [link text](https://example.com).
   links: buttons under the entry, e.g. { label: "Paper", url: "https://..." }
   visual: "litmus" shows the animated weak-memory example next to an entry.

   NOTE (double-blind review): descriptions are kept at research-area level
   on purpose. This file is public (and so is the repo), so don't add tools,
   techniques or results of unpublished work here, not even in comments,
   until the paper is public.
   ===================================================================== */
window.SITE = window.SITE || {};   // leave this line as it is

SITE.researchIntro = "Undergraduate researcher at the [Software Engineering Research Center (SERC)](https://serc.iiit.ac.in/), IIIT Hyderabad, since May 2025, advised by [Prof. Abhishek Kr Singh](https://sites.google.com/view/abhishek-singh/home).";

SITE.research = [
    {
        featured: true,
        visual: "litmus",   // animated store-buffering example; "" to remove it
        title: "Concurrency and weak memory models",
        meta: "",
        when: "",
        description: "Correctness of concurrent programs on modern hardware, where memory operations can become visible to other threads out of order.",
        tags: ["Concurrency", "Memory models"],
        links: []
    },
    {
        title: "Trustworthy automated programming",
        meta: "",
        when: "",
        description: "Making AI-generated code trustworthy by connecting what the user intended with formal specifications.",
        tags: ["Formal methods"],
        links: []
    }
];
