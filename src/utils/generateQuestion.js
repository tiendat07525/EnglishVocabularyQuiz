import { shuffle } from "./shuffle";

export function generateQuestions(vocabulary, mode = "en-to-vi") {
  return shuffle(vocabulary).map((item) => {
    const wrongOptions = shuffle(
      vocabulary
        .filter((vocab) => vocab.word !== item.word)
        .map((vocab) => (mode === "en-to-vi" ? vocab.meaning : vocab.word))
    ).slice(0, 3);

    const correctAnswer = mode === "en-to-vi" ? item.meaning : item.word;

    return {
      question: mode === "en-to-vi" ? item.word : item.meaning,
      options: shuffle([correctAnswer, ...wrongOptions]),
      answer: correctAnswer,
    };
  });
}
