export interface ReelSlot {
  id: string;
  title: string;
  caption: string;
  videoUrl: string;
}

export const REELS_SLOTS: ReelSlot[] = [
  {
    id: "reel-01",
    title: "Hook Breakdown #01",
    caption: "First 3 seconds retention analysis and pacing cut.",
    videoUrl: "",
  },
  {
    id: "reel-02",
    title: "Retail B2C Case Clip",
    caption: "Buyer-question format that drove real local inquiries.",
    videoUrl: "",
  },
  {
    id: "reel-03",
    title: "Creator Scripting Note",
    caption: "How assumption-challenge openers hold attention.",
    videoUrl: "",
  },
];
