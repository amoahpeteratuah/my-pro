// Question bank and generators for RS-BrightQuest.
// Questions are generated locally. No remote APIs or external data are used.
(function () {
  "use strict";

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const int = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);
  const band = {
    young: { max: 10, addMax: 10, multMax: 5, wordSet: 0 },
    middle: { max: 30, addMax: 50, multMax: 10, wordSet: 1 },
    older: { max: 100, addMax: 150, multMax: 12, wordSet: 2 }
  };

  const wordSets = [
    ["sun", "cat", "fish", "tree", "book", "moon"],
    ["planet", "garden", "pencil", "rainbow", "window", "journey"],
    ["curious", "adventure", "discover", "wonderful", "knowledge", "imagine"]
  ];
  const science = [
    { q: "Which part of a plant usually takes in water from the soil?", a: "Roots", o: ["Roots", "Flowers", "Leaves", "Fruit"], hint: "Think about the part that grows underground." },
    { q: "Which planet is known as the Red Planet?", a: "Mars", o: ["Earth", "Mars", "Venus", "Jupiter"], hint: "Its name begins with M." },
    { q: "What do bees help flowers do?", a: "Pollinate", o: ["Pollinate", "Sleep", "Melt", "Move"], hint: "They carry pollen from flower to flower." },
    { q: "Which state of water is ice?", a: "Solid", o: ["Gas", "Liquid", "Solid", "Steam"], hint: "It keeps its own shape when frozen." },
    { q: "Which star is closest to Earth?", a: "The Sun", o: ["Sirius", "The Sun", "Polaris", "Vega"], hint: "It gives our planet daylight." },
    { q: "What do humans breathe in to stay alive?", a: "Oxygen", o: ["Oxygen", "Helium", "Smoke", "Carbon"], hint: "Plants release this gas during photosynthesis." }
  ];
  const geography = [
    { q: "How many continents are there on Earth?", a: "7", o: ["5", "6", "7", "8"], hint: "Count Africa, Asia, Europe, North America, South America, Antarctica and Australia." },
    { q: "Which is the largest ocean?", a: "Pacific Ocean", o: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], hint: "It lies between Asia/Australia and the Americas." },
    { q: "Which continent is Ghana in?", a: "Africa", o: ["Asia", "Africa", "Europe", "South America"], hint: "Ghana is on the western side of this continent." },
    { q: "What is a map used for?", a: "Finding places", o: ["Cooking food", "Finding places", "Measuring temperature", "Growing plants"], hint: "It helps us understand where things are." },
    { q: "Which direction is opposite north?", a: "South", o: ["East", "West", "South", "North-east"], hint: "It is usually shown at the bottom of a simple compass." }
  ];
  const riddles = [
    { q: "I have hands but cannot clap. What am I?", a: "A clock", o: ["A clock", "A robot", "A tree", "A book"], hint: "You can use me to tell the time." },
    { q: "What has many keys but cannot open a door?", a: "A piano", o: ["A piano", "A lock", "A house", "A map"], hint: "It makes music." },
    { q: "What gets wetter as it dries?", a: "A towel", o: ["A towel", "The sun", "A candle", "A shoe"], hint: "You use it after a bath." },
    { q: "I am full of holes but can still hold water. What am I?", a: "A sponge", o: ["A basket", "A sponge", "A net", "A sieve"], hint: "You might use me to wash dishes." }
  ];

  function numericQuestion(kind, ageBand) {
    const cfg = band[ageBand] || band.middle;
    let a, b, answer, prompt, emoji = "🔢";
    if (kind === "addition") {
      a = int(0, cfg.addMax); b = int(0, cfg.addMax); answer = a + b; prompt = `What is ${a} + ${b}?`;
    } else if (kind === "subtraction") {
      a = int(1, cfg.addMax); b = int(0, a); answer = a - b; prompt = `What is ${a} − ${b}?`;
    } else if (kind === "multiplication") {
      a = int(2, cfg.multMax); b = int(2, cfg.multMax); answer = a * b; prompt = `What is ${a} × ${b}?`;
    } else {
      const step = int(1, ageBand === "young" ? 3 : ageBand === "middle" ? 7 : 15);
      a = int(1, cfg.max); const b2 = a + step, c = b2 + step; answer = c + step;
      prompt = `Find the next number: ${a}, ${b2}, ${c}, ?`; emoji = "🧩";
    }
    const options = new Set([answer]);
    while (options.size < 4) {
      const delta = int(1, Math.max(4, Math.ceil(Math.abs(answer) * 0.25)));
      options.add(Math.max(0, answer + (Math.random() < 0.5 ? delta : -delta)));
    }
    return { prompt, answer: String(answer), options: shuffle([...options].map(String)), hint: "Take your time. You can do this!", emoji, type: "NUMBER QUEST" };
  }

  function wordQuestion(ageBand) {
    const word = pick(wordSets[(band[ageBand] || band.middle).wordSet]);
    const missingIndex = int(0, word.length - 1);
    const answer = word[missingIndex].toUpperCase();
    const masked = word.slice(0, missingIndex) + "_" + word.slice(missingIndex + 1);
    const letters = new Set([answer]);
    while (letters.size < 4) letters.add(String.fromCharCode(65 + int(0, 25)));
    return { prompt: `Which letter completes this word: ${masked.toUpperCase()}?`, answer, options: shuffle([...letters]), hint: `Clue: the word has ${word.length} letters.`, emoji: "📚", type: "WORD WIZARD" };
  }

  function countLettersQuestion(ageBand) {
    const word = pick(wordSets[(band[ageBand] || band.middle).wordSet]);
    const answer = word.length;
    const opts = new Set([answer]);
    while (opts.size < 4) opts.add(Math.max(1, answer + int(-2, 2)));
    return { prompt: `How many letters are in “${word}”?`, answer: String(answer), options: shuffle([...opts].map(String)), hint: "Say the word slowly and count each letter.", emoji: "🔤", type: "WORD WIZARD" };
  }

  function fixedQuestion(item, type, emoji) {
    return { prompt: item.q, answer: item.a, options: shuffle([...item.o]), hint: item.hint || "Think carefully. You have got this!", emoji, type };
  }

  window.RSBrightQuestQuestions = {
    make(worldId, ageBand, level) {
      switch (worldId) {
        case "numbers": return numericQuestion(["addition", "subtraction", "multiplication", "pattern"][(level - 1) % 4], ageBand);
        case "words": return level % 2 ? wordQuestion(ageBand) : countLettersQuestion(ageBand);
        case "brain": return level % 2 ? fixedQuestion(pick(riddles), "BRAIN MASTER", "🧠") : numericQuestion("pattern", ageBand);
        case "science": return fixedQuestion(pick(science), "YOUNG SCIENTIST", "🔬");
        case "world": return fixedQuestion(pick(geography), "WORLD EXPLORER", "🌍");
        default: return numericQuestion("addition", ageBand);
      }
    }
  };
})();
