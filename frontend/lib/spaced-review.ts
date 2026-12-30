export type ReviewQuestion = {
  topic: string;
  question: string;
  reference_answer: string;
  feedback: string;
};

export type ReviewCard = ReviewQuestion & {
  id: string;
  sessionId: string;
  due: string;
  streak: number;
};

export type Rating = "forgot" | "uncertain" | "mastered";

const intervals = [3, 7, 14, 30];

// Local calendar dates keep the review day stable across daylight saving changes.
export function reviewDate(now: Date, days = 0) {
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function schedule(card: ReviewCard, rating: Rating, now: Date): ReviewCard {
  const streak = rating === "mastered" ? Math.min(card.streak + 1, intervals.length) : 0;
  const days = rating === "forgot" ? 1 : rating === "uncertain" ? 2 : intervals[streak - 1];
  return { ...card, streak, due: reviewDate(now, days) };
}

export function makeCard(sessionId: string, index: number, q: ReviewQuestion): ReviewCard {
  return {
    id: `${sessionId}:${index}`,
    sessionId,
    topic: q.topic,
    question: q.question,
    reference_answer: q.reference_answer,
    feedback: q.feedback,
    streak: 0,
    due: reviewDate(new Date()),
  };
}
