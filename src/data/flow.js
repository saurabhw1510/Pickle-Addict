import { eventGallery, communityGallery } from "./eventPhotos";

export const pathways = [
  {
    label: "Compete",
    to: "/events",
    text: "Find your next tournament. Bring your game.",
  },
  {
    label: "Train",
    to: "/coaching",
    text: "Build confidence, sharpen skills, keep progressing.",
  },
  {
    label: "Connect",
    to: "/contact?interest=community",
    text: "Meet the people who share your love of the court.",
  },
  {
    label: "Partner",
    to: "/partners",
    text: "Create something bigger with Pickle Addict.",
  },
];
export const bottomActions = [
  { label: "Play", to: "/contact?interest=community" },
  { label: "Compete", to: "/events" },
  { label: "Train", to: "/coaching" },
  { label: "Partner", to: "/partners" },
];
export const partners = [
  {
    name: "Zyrex Sports",
    label: "ZyrexSports.com",
    background: "#ffffff",
    href: "https://zyrexsports.com/",
    image: "/images/partners/zyrex.webp",
    width: 600,
    height: 128,
  },
  {
    name: "Traction",
    background: "#111c16",
    href: "https://www.tractionrackets.com/",
    image: "/images/partners/traction-official.webp",
    width: 600,
    height: 70,
  },
  {
    name: "LITA7",
    background: "#000000",
    image: "/images/partners/lita7.webp",
    width: 600,
    height: 157,
  },
  {
    name: "Playmakers Academy",
    background: "#f7f7f7",
    image: "/images/partners/playmakers.webp",
    width: 329,
    height: 260,
  },
  {
    name: "Total Sports & Fitness",
    background: "#ef4224",
    image: "/images/partners/total-sports.webp",
    width: 245,
    height: 85,
  },
  {
    name: "Fast&Up",
    background: "#ffffff",
    href: "https://in.fastandup.com/",
    image: "/images/partners/fast-and-up.webp",
    width: 232,
    height: 65,
  },
  {
    name: "Pickleball Thane",
    background: "#06162d",
    image: "/images/partners/pickleball-thane.webp",
    width: 270,
    height: 195,
  },
];
export const coachingPrograms = [
  {
    title: "Clinics",
    text: "Focused practice on a specific part of your game. Upcoming clinic dates and formats will be announced here.",
  },
  {
    title: "Pickle Addict coaching (one-on-one sessions)",
    text: "Personal coaching built around your game, your goals, and the skills you want to develop.",
  },
  {
    title: "Playmakers Academy (group sessions)",
    text: "Learn together, practise together, and build your game through guided group sessions.",
  },
  {
    title: "Junior development",
    text: "Help young players discover pickleball and build a strong foundation.",
  },
];
export const progression = [
  ["Discover", "Get comfortable with the paddle, the court, and the rules."],
  ["Develop", "Work on consistency, movement, and shot selection."],
  ["Compete", "Bring your skills into match play and keep learning."],
];
export const founderJourney = [
  "Player",
  "Coach",
  "Community Builder",
  "Tournament Organizer",
  "Entrepreneur",
];
export const galleryCategories = [
  "All",
  "PickleAddict Nights",
  "Tournament photos",
  "ATP moments",
  "Community",
  "Coaching",
  "Behind the scenes",
];
export const gallery = [...eventGallery, ...communityGallery];
export const storyCategories = [
  "Community stories",
  "Testimonials",
  "Tournament announcements",
  "Winners",
  "Player stories",
  "Partner announcements",
  "Community milestones",
];
export const interests = {
  community: "Joining the community",
  coaching: "Book a coaching session",
  partner: "Partnership enquiry",
  events: "Tournament enquiry",
  atp: "ATP enquiry",
};
