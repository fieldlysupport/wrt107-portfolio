const goals = [
    {
        number: 6,
        title: "Finding My Voice",
        goal: "Recognize and articulate how their values, goals, and/or lived experiences inform their choices as writers.",
        artifact: "Project 1 — English as a Tool",
        symbol: "Aa",
        visual: "From learning English to living in English.",
        reflection: ""
    },
    {
        number: 8,
        title: "Understanding My Audience",
        goal: "Identify and analyze how texts are influenced by their rhetorical situations, genres, and modalities.",
        artifact: "Genre Analysis Proposal",
        symbol: "◎",
        visual: "Audience · Purpose · Context",
        reflection: ""
    },
    {
        number: 9,
        title: "Beyond the Fight Card",
        goal: "Analyze genres and their conventions within various rhetorical, cultural, and linguistic contexts.",
        artifact: "Project 2 — UFC Fight Cards",
        symbol: "VS",
        visual: "Every design choice has a purpose.",
        reflection: ""
    },
    {
        number: 4,
        title: "Learning Through Feedback",
        goal: "Suggest constructive global and local revisions to other writers.",
        artifact: "Peer Review 2",
        symbol: "✎",
        visual: "Helping others become better writers.",
        reflection: ""
    },
    {
        number: 7,
        title: "Recognizing My Progress",
        goal: "Use meaningful, multifaceted, ongoing reflection to identify how knowledge, skills, processes, and experiences can transfer across writing contexts.",
        artifact: "Unit 1 Reflection",
        symbol: "↗",
        visual: "Progress happens one step at a time.",
        reflection: ""
    }
];

document.getElementById("goal-list").innerHTML =
    goals.map((g, i) => `
        <a class="goal-link" href="#goal-${g.number}">
            <span class="number">0${i + 1}</span>
            <div class="goal-info">
                <small>COURSE GOAL ${g.number}</small>
                <h3>${g.title}</h3>
                <span>${g.artifact}</span>
            </div>
            <span>↗</span>
        </a>
    `).join("");

document.getElementById("chapters").innerHTML =
    goals.map((g, i) => `
        <section class="chapter" id="goal-${g.number}">
            <div class="eyebrow">
                CHAPTER 0${i + 1} / COURSE GOAL ${g.number}
            </div>

            <h2>${g.title}</h2>

            <div class="official-goal">
                <strong>Official Course Goal</strong>
                <p>${g.goal}</p>
            </div>

            <div class="chapter-grid">
                <div class="panel">
                    <div class="eyebrow">MY ARTIFACT</div>
                    <h3>${g.artifact}</h3>
                    <p class="draft-note">
                        Original document will be attached here.
                    </p>
                </div>

                <div class="panel">
                    <div class="eyebrow">VISUAL REFLECTION</div>
                    <div class="visual">
                        <div class="visual-symbol">${g.symbol}</div>
                        <p>${g.visual}</p>
                    </div>
                </div>
            </div>

            <div class="reflection">
                <div class="eyebrow">WRITTEN REFLECTION</div>
                <p>${g.reflection || "Reflection — draft in progress."}</p>
            </div>
        </section>
    `).join("");

window.addEventListener("scroll", () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = total > 0 ? window.scrollY / total * 100 : 0;
    document.getElementById("progress").style.width = percentage + "%";
});

const reflections = {
    6: `I chose my literacy narrative for this goal because it represents a big part of my life and my personal development. In this project I wrote about my journey with the English language, starting from a situation where I got lost with my little brother in the United States and couldn't even ask for directions. Today I study at an American university and use English every day. One of the hardest parts of this project was showing instead of telling. At first I was mostly listing my experiences instead of describing the actual situations and how I felt. Writing this project made me realize how much my personal experiences influence the things I choose to write about and how I want the reader to understand them.`,

    8: `When I started working on my genre analysis proposal, I already knew a lot about UFC fight cards because I have been interested in combat sports for many years. What I never really thought about was the different audiences that use them and the different reasons why they use them. For example, a fan might look at a fight card to see who is fighting, while a promoter uses the same fight card to attract more viewers. This helped me understand the meaning of audience, purpose, and context. I realized that when writing something, I need to consider who is going to read it and what I want them to understand. I believe this is something that will also help me a lot in the business world.`,

    9: `Before working on Project 2, I mostly looked at UFC fight cards as a way to know who is fighting and when. During the genre analysis I started paying attention to things that I never really thought about before, such as the size of the fighters' pictures, the order of the fights, and the colors and fonts being used. One example that I found interesting was UFC 306 and how the design was connected to Mexican culture. I realized that these conventions are not only there to make the fight card look good, but each one of them has a purpose. One thing that I learned from this project is that even something I have been familiar with for years can teach me something new when I look at it from a different perspective.`,

    4: `I chose this peer review because I think it helped me with my own project as well. The genre analysis I reviewed was about nutrition labels. When I went over the project, I noticed that there were a lot of dry facts, but I was still left with questions about how to actually read nutrition labels. I suggested adding pictures of actual labels and more details about the discourse community. I also suggested adding more structure between the paragraphs and fixing the links that didn't work. I think the author did a very good job explaining the first convention and using citations. After doing this peer review, I think it would be helpful for me to go over my own projects and ask myself if someone who isn't familiar with my topic would understand what I'm trying to explain.`,

    7: `One thing that I learned from my Unit 1 reflection is the importance of looking back at my own progress. Sometimes when you are in the middle of a process you don't really notice how much you are improving. When I reflected on my literacy narrative, I realized how different my relationship with English is today compared to when I was younger. I also wrote about the things that I struggled with during the project, especially showing instead of telling and finding a good way to end my narrative. Looking back at these struggles helps me understand what I should do differently in my future writing assignments. I think reflection is something that can help me not only as a student but also in my personal and professional life.`
};

const conclusion = `I personally really enjoyed Writing 107 and being a part of this class. When I started the semester, I didn't really know what a literacy narrative or a genre analysis was supposed to look like. One of the things I struggled with the most was showing instead of telling. In my first project I was basically listing my experiences like grocery lists instead of actually describing the situations.

I think the revision process was one of the most helpful parts of this course. Having other people go over my projects and give me suggestions helped me find things that I didn't notice myself.

My advice to future Writing 107 students would be to choose topics that they actually care about. For me, writing about my own experiences and about the UFC made the projects a lot more interesting. I would also suggest not waiting until the final draft to go over your mistakes.

I want to go into business in the future, and I think understanding who your audience is and how to explain things clearly will be very useful for me.`;

goals.forEach(g => {
    g.reflection = reflections[g.number];

    const section = document.querySelector(
        "#goal-" + g.number + " .reflection p"
    );

    section.textContent = g.reflection;
});

const finalReflection = document.querySelector(
    "#conclusion .draft-note"
);

finalReflection.textContent = conclusion;
finalReflection.classList.remove("draft-note");
finalReflection.classList.add("final-reflection");

console.table(
    goals.map(g => ({
        Goal: g.number,
        Words: g.reflection.trim().split(/\s+/).length,
        Requirement: "100-150"
    }))
);

console.log(
    "Concluding reflection:",
    conclusion.trim().split(/\s+/).length,
    "words"
);


const artifactFiles = {
    6: "project1.pdf",
    8: "proposal.pdf",
    9: "project2.pdf",
    4: "peer-review.pdf",
    7: "reflection.pdf"
};

goals.forEach(g => {
    const panel = document.querySelector(
        "#goal-" + g.number + " .panel"
    );

    const file = "artifacts/" + artifactFiles[g.number];

    panel.querySelector(".draft-note").remove();

    panel.insertAdjacentHTML("beforeend", `
        <div class="document-cover">
            <div class="document-icon">PDF</div>
            <span>ORIGINAL COURSEWORK</span>
            <strong>${g.artifact}</strong>
            <small>Writing 107 · Fall 2026</small>
        </div>

        <button class="artifact-button"
            onclick="toggleArtifact(${g.number})">
            View Original Assignment
        </button>

        <a class="artifact-secondary"
            href="${file}" target="_blank"
            rel="noopener">
            Open full document ↗
        </a>

        <div id="document-${g.number}"
            class="document-viewer" hidden>
            <iframe data-src="${file}"
                title="${g.artifact}"
                loading="lazy">
            </iframe>
        </div>
    `);
});

function toggleArtifact(number) {
    const viewer = document.getElementById(
        "document-" + number
    );

    const button = document.querySelector(
        "#goal-" + number + " .artifact-button"
    );

    viewer.hidden = !viewer.hidden;

    if (!viewer.hidden) {
        const frame = viewer.querySelector("iframe");

        if (!frame.src) {
            frame.src = frame.dataset.src;
        }

        button.textContent = "Close Document";
    } else {
        button.textContent = "View Original Assignment";
    }
}


const visualReflections = {
6: `
<svg viewBox="0 0 500 320" role="img"
aria-label="Comparison between learning English and using English in daily life">
<rect width="500" height="320" fill="#142438"/>
<rect x="20" y="40" width="210" height="230" rx="8" fill="#f6f3eb"/>
<rect x="270" y="40" width="210" height="230" rx="8" fill="#f6f3eb"/>
<g fill="#142438" text-anchor="middle">
<text x="125" y="75" font-size="15" font-weight="bold">BEFORE</text>
<text x="375" y="75" font-size="15" font-weight="bold">NOW</text>
<text x="125" y="145" font-size="55" font-family="Georgia">ABC</text>
<text x="375" y="145" font-size="55" font-family="Georgia">UA</text>
<text x="125" y="185" font-size="17">Learning English</text>
<text x="375" y="185" font-size="17">Living in English</text>
<text x="125" y="220" font-size="13">Vocabulary and grammar</text>
<text x="375" y="220" font-size="13">College and daily life</text>
</g>
<path d="M237 155 H263 M255 147 L263 155 L255 163"
stroke="#c5a477" stroke-width="3" fill="none"/>
<text x="250" y="300" fill="#c5a477" font-size="14"
text-anchor="middle">From studying a language to using it.</text>
</svg>`,

8: `
<svg viewBox="0 0 500 320" role="img"
aria-label="Audience purpose and context connected to genre">
<rect width="500" height="320" fill="#142438"/>
<path d="M250 65 L100 245 L400 245 Z"
fill="none" stroke="#c5a477" stroke-width="3"/>
<path d="M250 65 L250 170 M100 245 L250 170 M400 245 L250 170"
stroke="#c5a477" stroke-dasharray="6 5"/>
<g fill="#f6f3eb">
<circle cx="250" cy="65" r="50"/>
<circle cx="100" cy="245" r="50"/>
<circle cx="400" cy="245" r="50"/>
</g>
<circle cx="250" cy="170" r="40" fill="#ab0520"/>
<g text-anchor="middle" fill="#142438" font-size="16" font-weight="bold">
<text x="250" y="63">Audience</text>
<text x="100" y="243">Purpose</text>
<text x="400" y="243">Context</text>
</g>
<g text-anchor="middle" fill="#142438" font-size="11">
<text x="250" y="81">Who?</text>
<text x="100" y="261">Why?</text>
<text x="400" y="261">When and where?</text>
</g>
<text x="250" y="175" fill="white" font-size="16"
text-anchor="middle">Genre</text>
</svg>`,

9: `
<svg viewBox="0 0 500 320" role="img"
aria-label="Illustrative fight card showing hierarchy, branding and event information">
<rect width="500" height="320" fill="#142438"/>
<rect x="110" y="15" width="280" height="290"
fill="#181818" stroke="#c5a477"/>
<rect x="110" y="15" width="280" height="45" fill="#ab0520"/>
<text x="250" y="44" fill="white" text-anchor="middle"
font-size="24" font-weight="bold">FIGHT NIGHT</text>
<g fill="#888">
<circle cx="185" cy="103" r="28"/>
<circle cx="315" cy="103" r="28"/>
<path d="M140 175 Q140 135 185 135 Q230 135 230 175Z"/>
<path d="M270 175 Q270 135 315 135 Q360 135 360 175Z"/>
</g>
<text x="250" y="130" fill="white" font-size="22"
font-weight="bold" text-anchor="middle">VS</text>
<text x="250" y="195" fill="white" font-size="19"
text-anchor="middle" font-weight="bold">MAIN EVENT</text>
<rect x="130" y="210" width="240" height="25" fill="#444"/>
<text x="250" y="227" fill="white" font-size="13"
text-anchor="middle">CO-MAIN EVENT</text>
<text x="250" y="255" fill="#bbb" font-size="12"
text-anchor="middle">PRELIMINARY FIGHTS</text>
<text x="250" y="285" fill="#c5a477" font-size="13"
text-anchor="middle">DATE / TIME / LOCATION</text>
<g stroke="#c5a477" stroke-width="1.5" fill="none">
<path d="M110 35 H35 V65"/>
<path d="M185 103 H25 V130"/>
<path d="M390 190 H450 V170"/>
<path d="M390 280 H450 V260"/>
</g>
<g fill="#f6f3eb" font-size="10" text-anchor="middle">
<text x="48" y="80">Branding</text>
<text x="52" y="145">Fighter</text>
<text x="52" y="158">Images</text>
<text x="445" y="155">Fight</text>
<text x="445" y="166">Hierarchy</text>
<text x="445" y="245">Event</text>
<text x="445" y="256">Details</text>
</g>
</svg>`,

4: `
<svg viewBox="0 0 500 320" role="img"
aria-label="A peer review meme about noticing mistakes in your own writing">
<rect width="500" height="320" fill="#f6f3eb"/>
<text x="250" y="32" text-anchor="middle" fill="#142438"
font-size="19" font-weight="bold">ME DURING PEER REVIEW</text>
<rect x="35" y="55" width="200" height="170" rx="5" fill="#ddd8ce"/>
<rect x="265" y="55" width="200" height="170" rx="5" fill="#ddd8ce"/>
<g fill="#c5a477">
<circle cx="135" cy="125" r="45"/>
<circle cx="365" cy="125" r="45"/>
</g>
<g fill="#142438">
<circle cx="120" cy="115" r="5"/>
<circle cx="150" cy="115" r="5"/>
<circle cx="350" cy="115" r="5"/>
<circle cx="380" cy="115" r="5"/>
</g>
<path d="M120 140 Q135 158 150 140"
stroke="#142438" stroke-width="3" fill="none"/>
<ellipse cx="365" cy="145" rx="9" ry="12" fill="#142438"/>
<g fill="#142438" text-anchor="middle" font-size="13">
<text x="135" y="190">This needs more</text>
<text x="135" y="207">examples.</text>
<text x="365" y="190">Wait... so does</text>
<text x="365" y="207">my project.</text>
</g>
<rect x="20" y="245" width="460" height="55" rx="4" fill="#142438"/>
<text x="250" y="279" fill="white" font-size="17"
font-weight="bold" text-anchor="middle">Peer review goes both ways.</text>
</svg>`,

7: `
<svg viewBox="0 0 500 320" role="img"
aria-label="Four steps of improvement from first draft to reflection">
<rect width="500" height="320" fill="#142438"/>
<rect x="25" y="235" width="112" height="60" fill="#657487"/>
<rect x="137" y="175" width="112" height="120" fill="#89939f"/>
<rect x="249" y="115" width="112" height="180" fill="#c5a477"/>
<rect x="361" y="55" width="112" height="240" fill="#f6f3eb"/>
<g text-anchor="middle" font-size="15" font-weight="bold">
<text x="81" y="270" fill="white">First Draft</text>
<text x="193" y="210" fill="white">Feedback</text>
<text x="305" y="150" fill="#142438">Revision</text>
<text x="417" y="90" fill="#142438">Reflection</text>
</g>
<path d="M55 200 L390 20 M370 20 H390 V40"
stroke="#c5a477" stroke-width="3" fill="none"/>
<text x="30" y="40" fill="#f6f3eb" font-size="18"
font-family="Georgia">Progress takes time.</text>
</svg>`
};

goals.forEach(g => {
    const visual = document.querySelector(
        "#goal-" + g.number + " .visual"
    );

    visual.innerHTML = `
        <div class="custom-visual">
            ${visualReflections[g.number]}
        </div>
        <p class="visual-caption">${g.visual}</p>
    `;
});


const cleanURL = new URL(window.location.href);

if (cleanURL.searchParams.has("utm_source")) {
    cleanURL.searchParams.delete("utm_source");
    window.history.replaceState({}, "", cleanURL);
}

