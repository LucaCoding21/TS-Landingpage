import type { ReactNode } from "react";

/* Google reviews of Therapeutic Strength. Word for word, so fix nothing here,
   including the typos. `short` is a piece of the same review. */
export type GoogleReview = { name: string; quote: string; short: string };

export const googleReviews: GoogleReview[] = [
  {
    name: "Mike Gerard",
    quote:
      "I was 70 at the time and wanted to return to Downhill skiing after 20+ years off. We worked on functional strength training and I returned to the slopes.",
    short: "I was 70 at the time… I returned to the slopes.",
  },
  {
    name: "Shashank Oberoi",
    quote:
      "I wanted to lose weight while keeping my low back and knees safe given the arthritis. Not only I achieve my goals but I also feel better in my joints where I have arthritis.",
    short: "I also feel better in my joints where I have arthritis.",
  },
  {
    name: "Wendy Mcgillivray",
    quote:
      "As a senior I noticed a discernible improvement in my muscle structure after only four visits.",
    short: "…a discernible improvement in my muscle structure after only four visits.",
  },
  {
    name: "Brad Done",
    quote:
      "If you want someone who knows how to get you stronger while protecting you and avoiding injuries, Rithik is the person to see.",
    short: "It feels safe and focused.",
  },
  {
    name: "Jim",
    quote:
      "I have been with him for 4 months and have noticed a lot of improvement in balance and muscle tone",
    short: "…a lot of improvement in balance and muscle tone",
  },
];

/* The tilted cards. <mark> is the yellow highlight. Same rule: word for word. */
export type ReviewCard = {
  name: string;
  meta: string;
  date: string;
  color: string;
  localGuide?: boolean;
  body: ReactNode;
};

const more = <span className="more">… More</span>;

export const reviewCards: ReviewCard[] = [
  {
    name: "Shashank Oberoi",
    meta: "5 reviews · 3 photos",
    date: "7 months ago",
    color: "#00796b",
    body: (
      <>
        Working with Rithik has truly changed my fitness level. I wanted to{" "}
        <mark>lose weight while keeping my low back and knees safe</mark> given
        the arthritis. Not only I achieve my goals but I also{" "}
        <mark>feel better in my joints</mark> where I have arthritis. My low{" "}
        {more}
      </>
    ),
  },
  {
    name: "Mike Gerard",
    meta: "5 reviews",
    date: "a year ago",
    color: "#1565c0",
    body: (
      <>
        I’ve been training with Rithik for 2 years now.
        <br />
        <mark>I was 70 at the time</mark> and wanted to return to Downhill
        skiing after 20+ years off. We worked on functional strength training
        and <mark>I returned to the slopes.</mark> I {more}
      </>
    ),
  },
  {
    name: "Wendy Mcgillivray",
    meta: "3 reviews",
    date: "7 months ago",
    color: "#689f38",
    body: (
      <>
        Rithik is an upbeat, cheerful and encouraging personal trainer. As a
        senior I noticed a{" "}
        <mark>
          discernible improvement in my muscle structure after only four visits.
        </mark>{" "}
        Thank you Rithik
      </>
    ),
  },
  {
    name: "Brad Done",
    meta: "Local Guide · 59 reviews · 6 photos",
    date: "a day ago",
    color: "#ef6c00",
    localGuide: true,
    body: (
      <>
        … <mark>It feels safe and focused.</mark> If you want someone who knows
        how to get you{" "}
        <mark>stronger while protecting you and avoiding injuries</mark>, Rithik
        is the person to see. I highly recommend him.
      </>
    ),
  },
  {
    name: "Jim",
    meta: "6 reviews",
    date: "Edited 9 months ago",
    color: "#5d4037",
    body: (
      <>
        Rethik has done a great job of <mark>getting me back in shape.</mark> I
        have been with him for 4 months and have noticed{" "}
        <mark>a lot of improvement in balance and muscle tone</mark>
      </>
    ),
  },
];
