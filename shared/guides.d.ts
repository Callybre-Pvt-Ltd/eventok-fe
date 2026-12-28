export interface Guide {
  title: string;
  description: string;
  intro: string;
  checks: string[];
  faqs: { question: string; answer: string }[];
}

export const guides: Record<string, Guide>;
export const organisers: Guide;
