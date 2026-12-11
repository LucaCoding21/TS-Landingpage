import type { ReactNode } from "react";

/* All the copy and image lists for the page live here. */

export const offer = [
  { icon: "/images/icons/stopwatch.svg", text: "3 Easy Workouts Per Week" },
  { icon: "/images/icons/calendar-check.svg", text: "6 Weeks Proven Fat Loss" },
  { icon: "/images/icons/diet.svg", text: "A Sustainable Diet Of Your Choice" },
];

/* Listed column by column: each inner array is one column on desktop. */
export const stories = [
  [
    { src: "/images/stories/mel-a.jpg", name: "Mel A." },
    { src: "/images/stories/ashley-hs.jpg", name: "Ashley H-S." },
    { src: "/images/stories/manuel-nd.jpg", name: "Manuel ND" },
  ],
  [
    { src: "/images/stories/janet-sk.jpg", name: "Janet S-K" },
    { src: "/images/stories/kathy-bm.jpg", name: "Kathy B M." },
    { src: "/images/stories/kelsey-l.jpg", name: "Kelsey L." },
  ],
  [
    { src: "/images/stories/mary-mh.jpg", name: "Mary M H." },
    { src: "/images/stories/ann-f.jpg", name: "Ann F." },
    { src: "/images/stories/kirsten-b.jpg", name: "Kirsten B." },
  ],
];

export type Review = {
  title: string;
  body?: string;
  name: string;
  date: string;
};

export const reviewCount = "177 Reviews";

/* The first two sit beside the rating card, the rest go in the row below. */
export const reviews: Review[] = [
  {
    title: "Excellent program!",
    body: "It really works! I had tried lots of other programs that didnt work, but the combo of the meal pans and workouts really pushed me!",
    name: "Sheila B",
    date: "2 days ago",
  },
  {
    title: "Great program and communication.",
    body: "The company was great to work with and services excellent!",
    name: "Brooke P",
    date: "2 days ago",
  },
  {
    title: "I have just completed my 6 week program with Gravity Transformation.",
    name: "Brooke P",
    date: "2 days ago",
  },
  {
    title:
      "This program was the kick in the pants I needed to jump start my health routine.",
    name: "Erica F",
    date: "2 days ago",
  },
];

export const nutritionPlan = [
  "Personalized meal plan based on your preferences.",
  "Grocery list to limit shopping time to ~15 min and, on average, spend less than $50.",
  "Recipe book with dozens of delicious recipes you can cook in 30 minutes or less.",
];

export const support = [
  {
    icon: "/images/icons/call.png",
    width: 184,
    height: 168,
    text: "A direct line of contact with your personal accountability coach. a",
  },
  {
    icon: "/images/icons/group.png",
    width: 208,
    height: 168,
    text: "A group of women on the same path to ask for help, vent to, or get encouragement from.",
  },
  {
    icon: "/images/icons/calendar.png",
    width: 192,
    height: 168,
    text: "Weekly check-ins to keep you on track and motivated",
  },
];

/* Listed column by column, like the success stories. */
export const testimonials = [
  [
    { src: "/images/testimonials/shanna-feldman.png", name: "Shanna Feldman" },
    { src: "/images/testimonials/amanda-esprit.png", name: "Amanda Esprit" },
  ],
  [
    { src: "/images/testimonials/alice-pellot.png", name: "Alice Pellot" },
    { src: "/images/testimonials/kara-borja.png", name: "Kara Kriska Borja" },
  ],
  [
    { src: "/images/testimonials/stojka-stojka.png", name: "Stojka Stojka" },
    { src: "/images/testimonials/yvonne-lorenzo.png", name: "Yvonne Lorenzo" },
  ],
];

export const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "Is this really free?",
    answer: (
      <p>
        Absolutely. Think of our 6-Week Sculpt like a free sample a restaurant
        might offer someone walking by. We want you to try our program
        absolutely free, so you know it works. And when the 6 weeks are done, we
        hope you’ll consider working with us long term. But if you decide you
        want to take what you’ve learned and continue losing weight on your own,
        that’s understandable too. Our program is 100% free, and you’ll never be
        obligated to pay a single cent.
      </p>
    ),
  },
  {
    question: "Is this a scam?",
    answer: (
      <p>
        No. We’ve been in business for over a decade and have helped tens of
        thousands of women lose weight. Our program is free because we want you
        to see the results for yourself. Once the six weeks are over and you’re
        in love with the way you look, we hope you’ll consider working with us
        long-term. But if not, that’s 100% okay, too.
      </p>
    ),
  },
  {
    question:
      "I’ve tried so many programs and none of them worked. How’s this any different?",
    answer: (
      <>
        <p>
          Look, we get it. There are so many cookie cutter programs out there
          that don’t consider the time constraints of being a woman over 40. Here
          are the top 3 reasons why our 6-Week Sculpt is completely different
          than anything you’ve tried before.
        </p>
        <p>
          1. <b>Nutrition:</b> As a woman over 40, you’re likely juggling so many
          responsibilities and you’re very short on time. That’s why our entire
          nutrition programs is designed to minimize the time spent shopping,
          prepping, and cooking. You’ll get everything laid out as simply and
          easily as possible so you can spend less time worrying about food and
          more time taking care of whatever life throws your way.
        </p>
        <p>
          Secondly, our nutrition program is designed to help women over 40 fight
          the effects of losing muscle mass. You see, muscle is what keeps you
          looking tone, gives your body the ability to burn off calories, and
          promotes overall hormonal health.
        </p>
        <p>
          Overall, our goal is to design a personalized nutrition program that
          minimizes time spent worrying about food, and maximizes the nutrients
          and macros needed to support the health needs of women over 40.
        </p>
        <p>
          2. <b>Workouts:</b> Every workout is carefully selected to help sculpt
          and tone without being hard on your joints. We’ve seen so many injuries
          happen from programs made for people in their 20s. After over a decade
          in the training space, we’ve seen it all, and we have variations of
          each exercise to help you lose weight without jeopardizing your health.
        </p>
        <p>
          3. <b>Support:</b> You can have the best nutrition and right workouts
          and still slip up. That’s what our exclusive community of women and
          direct line of coaches are for. You’ll have an entire support system of
          people who’ve been where you are there for you cheering you on. So
          whether you’re lacking motivation on a Monday, need someone to vent to,
          or want to celebrate your success, you’ll always have someone there.
        </p>
      </>
    ),
  },
  {
    question: "Will I be able to do the workouts?",
    answer: (
      <p>
        Absolutely. Every workout is curated for women over 40. What does that
        actually look like? You’ll get joint-friendly workouts that are suited to
        where you’re at in your fitness journey. Can’t do squats due to your
        knees or back? Not a problem. We have a replacement exercise for that. Or
        maybe you haven’t quite worked your way up to an exercise you’re finding
        too hard. That’s ok, we’ll have an easier variation you can do. Whatever
        your needs are, we’ll always be able to accommodate so you can find what
        works for you.
      </p>
    ),
  },
  {
    question:
      "What kind of meal plan will I get? Will my family also be able to eat this food?",
    answer: (
      <p>
        You’ll get a personalized meal plan that you and your family will love.
        Say, you aren’t a fan of fish, no problem. We’ll make sure there’s no
        fish in your meal plan and swap that out for another protein you’ll love.
        Maybe you love pasta. Great! So do we. You’ll have more pasta as a carb
        in your meal plan. Whatever your or your family’s preferences are, you’ll
        provide us with that information so we can make sure you have a meal plan
        you and your entire family will love and can stick to.
      </p>
    ),
  },
  {
    question: "How many days will I have to workout?",
    answer: (
      <p>
        You’ll only have to workout 3 days per week. And best of all, you can do
        it right at home! While you don’t need to buy a single piece of
        equipment, if you spend a few dollars you’ll see much better results. All
        you need are a few dumbbells and you can get an amazing workout at home.
      </p>
    ),
  },
  {
    question: "Do I need a gym membership?",
    answer: (
      <p>
        Absolutely not. If you prefer to go to a gym, we’ll have plenty of
        routines you can do at a gym. But by no means are you forced to attend a
        gym with our Free 6-Week Sculpt.
      </p>
    ),
  },
  {
    question: "Do I need to buy equipment to workout at home?",
    answer: (
      <p>
        No. You don’t have to buy any equipment, but we recommend you spend a few
        dollars on dumbbells because it will help you achieve much better
        results. If you can’t spend the money on dumbbells, that’s ok. We have
        plenty of body weight exercises to keep workouts fun, challenging, and,
        most importantly, on track to help you achieve your goals.
      </p>
    ),
  },
];
