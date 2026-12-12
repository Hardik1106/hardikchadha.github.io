/* =====================================================================
   PROJECTS: one { ... } block per project, shown in this order.
   url and when can be "" if there is no link / date.
   ===================================================================== */
window.SITE = window.SITE || {};   // leave this line as it is

SITE.projects = [
    {
        title: "Buy-Sell Marketplace",
        url: "https://github.com/Hardik1106/Buy-Sell",
        when: "Jan 2025",
        description: "A campus marketplace with listings, cart and orders, OTP-verified delivery and a Gemini-powered help chatbot. Login uses JWT, reCAPTCHA and campus single sign-on.",
        tags: ["MongoDB", "Express", "React", "Node.js"]
    },
    {
        title: "Distributed Network File System",
        url: "https://github.com/Hardik1106/Distributed-File-System",
        when: "Sep – Nov 2024",
        description: "A distributed file system in C where a naming server routes client requests to storage servers over TCP, with replication to backup servers. In a team of four, I worked on the naming server's request handling, LRU cache and logging.",
        tags: ["C", "Sockets", "Multithreading"]
    },
    {
        title: "C Shell",
        url: "https://github.com/Hardik1106/Shell",
        when: "Aug 2024",
        description: "A Linux shell written from scratch in C, with its own commands (hop, reveal, seek, proclore, log), foreground and background jobs, and signal handling.",
        tags: ["C", "Operating systems"]
    },
    {
        title: "Gas Analyzer",
        url: "https://github.com/Kushal-Mangla/ESW-Project/tree/main",
        when: "Monsoon 2024",
        description: "A long-range gas-leak monitor: an ESP32 with an MQ-2 sensor sends readings over LoRa radio to a gateway that uploads them to ThingSpeak, and a dashboard sends WhatsApp alerts through Twilio. I wrote the ESP32 firmware and designed the 3D-printed enclosures.",
        tags: ["ESP32", "LoRa", "Node.js", "Twilio", "PCB design"]
    }
];
