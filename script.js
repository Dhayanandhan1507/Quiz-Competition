const questions = [
    {
        q: "1) The philosopher’s ideas were too ____ for the audience.",
        options: ["a) complex", "b) profound", "c) abstruse","d) invariable"],
        answer:2
    },
    {
        q: "2) The speech was praised for its____?",
        options: [
            "a) brevity","b) duration","c) transcience","d) temper"],
        answer:0
    },
    {
        q: "3) The link between smoking and cancer is a clear ____?",
        options: ["a) tinkerer", "b) causality", "c) reason","d) abandon"],
        answer:1
    },
    {
        q: "4) He’s a ____he plays guitar but never seriously?",
        options: ["a) dilettante", "b) occasion", "c) non- professional","d) allocate"],
        answer:0
    },
    {
        q: "5) Fashion trends are ____?",
        options: ["a) evanescent", "b) ephemeral", "c) momentary","d) prospect"],
        answer:1
    },
    {
        q: "6) She’s ___about her handwriting?",
        options: ["a) fastidious", "b) meticulous", "c) demanding","d) browse"],
        answer:0
    },
    {
        q: "7) His ____smile put me at ease?",
        options: ["a) authentic", "b) unquestionable", "c) genuine","d) embrace"],
        answer:2
    },
    {
        q: "8) In ____I should have saved money?",
        options: ["a) afterthought", "b) bhindsight", "c) retrospect","d) relevant"],
        answer:1
    },
    {
        q: "9) The artist was an ____in the traditional art world?",
        options: ["a) iconoclast", "b) dissentient", "c) heretic","d) leverage"],
        answer:0
    },
    {
        q: "10) The essay____modern VS ancient architecture?",
        options: ["a) juctapose", "b) colligate", "c) contrast","d) brainstorm"],
        answer:0
    },
    {
        q: "11) She ____the dough for 10 minutes?",
        options: ["a) patting", "b) molding ", "c) kneaded","d) ponder"],
        answer:2
    },
    {
        q: "12) The ____glow of the candles?",
        options: ["a) luminous", "b) lambent", "c) radiant","d) remarkable"],
        answer:1
    },
    {
        q: "13) Gold is a_____ metal?",
        options: ["a) ductile", "b) malleable", "c) tensile","d) precede"],
        answer:1
    },
    {
        q: "14) His _____ explanation confused everyone?",
        options: ["a) nebulous", "b) vague", "c) indistinct","d) intervene"],
        answer:0
    },
    {
        q: "15) The jargon _____the report’s meaning?",
        options: ["a) complicate", "b) garble", "c) obfuscate","d) narrative"],
        answer:2
    },
    {
        q: "16) the _____influence of gossip?",
        options: ["a) cdestructive", "b) pernicious", "c) oinimical","d) skimpy"],
        answer:1
    },
    {
        q: "17) The _____village was straight out of a storybook?",
        options: ["a) quaint", "b) charming", "c) picturesque","d) procedure"],
        answer:0
    },
    {
        q: "18) She’s _____after years of struggles?",
        options: ["a) resilient", "b) adaptable", "c) durable","d) succulent"],
        answer:0
    },
    {
        q: "19) His _____wasn’t appreciatated?",
        options: ["a) acerbic", "b) taunting", "c) sarcasm","d) uncanny"],
        answer:2
    },
    {
        q: "20) There wasa _____agreement to avoid politics?",
        options: ["a) suggested", "b) implicite", "c) tacit","d) consistent"],
        answer:2
    },
    {
        q: "21) Smartphones are _____today ?",
        options: ["a) pervasive", "b) ubiquitous", "c) rife","d) vulnerable"],
        answer:1
    },
    {
        q: "22) Stay _____for any symptoms?",
        options: ["a) observant ", "b) attentive", "c) vigilant","d) empathy"],
        answer:2
    },
    {
        q: "23) The cat _____in discomfort?",
        options: ["a) writhe", "b) twitch", "c) wriggle","d) dexterity"],
        answer:0
    },
    {
        q: "24) The policy was criticized as _____?",
        options: ["a) intolerant", "b) xenophobic", "c) ethnocentric","d) frantic"],
        answer:1
    },
    {
        q: "25) She _____to peer pressure?",
        options: ["a) capitulate", "b) yielded", "c) surrender","d) procedure"],
        answer:1
    },
    {
        q: "26) The empire was at its _____in the 16 th century?",
        options: ["a) zenith", "b) apex", "c) climax","d) logical"],
        answer:0
    },


];

let index = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").textContent = questions[index].q;

    for (let i = 0; i < 4; i++) {
        document.getElementById("opt" + i).textContent = questions[index].options[i];
    }
}

function checkAnswer(selected) {
    if (selected === questions[index].answer) {
        score++;
    }
    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz-box").style.display = "none";
        document.getElementById("result").textContent =
            "Your Score: " + score + "/" + questions.length;
    }
}

loadQuestion();
