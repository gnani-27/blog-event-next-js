export type EventItem = {
  id: number;
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
  {
    id: 1,
    title: "React India Conference 2026",
    image: "/images/event1.png",
    slug: "react-india-conference-2026",
    location: "Bangalore International Exhibition Centre, Bengaluru",
    date: "2026-07-15",
    time: "09:00 AM",
  },
  {
    id: 2,
    title: "Startup Networking Meetup",
    image: "/images/event2.png",
    slug: "startup-networking-meetup-bangalore",
    location: "WeWork Galaxy, Residency Road, Bengaluru",
    date: "2026-06-10",
    time: "06:30 PM",
  },
  {
    id: 3,
    title: "Full Stack Developer Bootcamp",
    image: "/images/event3.png",
    slug: "fullstack-developer-bootcamp",
    location: "Online Event",
    date: "2026-08-01",
    time: "10:00 AM",
  },
  {
    id: 4,
    title: "AI & Machine Learning Summit",
    image: "/images/event4.png",
    slug: "ai-ml-summit-bangalore",
    location: "Sheraton Grand, Whitefield, Bengaluru",
    date: "2026-09-05",
    time: "09:30 AM",
  },
];
