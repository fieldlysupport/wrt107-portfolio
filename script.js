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
6: `<img src="assets/visuals/goal-6.svg" alt="From studying English to using English in college and daily life" style="width:100%;height:auto;display:block">`,
8: `<img src="assets/visuals/goal-8.jpg" alt="Audience, purpose and context of UFC fight cards" style="width:100%;height:auto;display:block">`,
9: `<div style="background:#142438;padding:14px;color:#fff;border-radius:8px"><img src="assets/visuals/ufc229.jpg" alt="UFC 229 fight card from my genre analysis proposal" style="width:100%;height:auto;display:block"><div style="font-size:14px;line-height:1.6;padding:12px 0 0"><strong>↑ Visual hierarchy:</strong> Main event fighters dominate the top.<br><strong>↑ Branding:</strong> The UFC logo identifies the promoter.<br><strong>↑ Organization:</strong> Main card and prelims are separated by headings and broadcast times.<br><small>Source: fight card reproduced in my Genre Analysis Proposal (UFC 229).</small></div></div>`,
4: `<img src="assets/visuals/goal-4.jpg" alt="Peer review meme: my draft is fine, then realizing feedback makes it better" style="width:100%;height:auto;display:block">`,
7: `<img src="assets/visuals/goal-7.jpg" alt="Mountain trail representing drafting, revision, feedback and growth" style="width:100%;height:auto;display:block">`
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

