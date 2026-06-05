import { Suspense } from "react";
import BookEvent from "./BookEvent";
import { IEvent } from "@/database";
import { getSimilarEventBySlug } from "@/lib/actions/event.actions";
import { notFound } from "next/navigation";
import Image from "next/image";
import { cacheLife } from "next/cache";
import EventCard from "./EventCard";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const EventDetailItem = ({
  icon,
  label,
  alt,
}: {
  icon: string;
  label: string;
  alt: string;
}) => (
  <div className="flex-row-gap-2 items-center">
    <Image src={icon} alt={alt} height={17} width={17} />
    <p>{label}</p>
  </div>
);

const EventAgenda = ({ agendaItem }: { agendaItem: string[] }) => (
  <div className="agenda">
    <h2>Agenda</h2>
    <ul>
      {agendaItem.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

const EventTags = ({ tags }: { tags: string[] }) => (
  <div className="flex flex-row gap-2 flex-wrap">
    {tags.map((tag) => (
      <div className="pill" key={tag}>
        {tag}
      </div>
    ))}
  </div>
);

const EventDetail = async ({ slug }: { slug: string }) => {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${BASE_URL}/api/events/${slug}`);
  const data = await response.json();
  const event = data.event;

  const {
    description,
    image,
    overview,
    date,
    time,
    location,
    mode,
    agenda,
    audience,
    organizer,
    tags,
  } = event;

  if (!description) return notFound();

  const booking = 10;

  const similarEvents: IEvent[] = await getSimilarEventBySlug(slug);
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center">Loading...</div>
      }
    >
      <section id="event">
        <div className="header">
          <h1>Event Description</h1>
          <p>{description}</p>
        </div>

        <div className="details">
          {/* left - event content */}
          <div className="content">
            <Image
              src={image}
              alt="Event Banner"
              width={800}
              height={800}
              className="banner"
            />

            <section className="flex-col-gap-2">
              <h2>Overview</h2>
              <p>{overview}</p>
            </section>

            <section className="flex-col-gap-2">
              <h2>Event Details</h2>
              <EventDetailItem
                alt="calender"
                icon="/icons/calendar.svg"
                label={date}
              />
              <EventDetailItem
                alt="clock"
                icon="/icons/clock.svg"
                label={time}
              />
              <EventDetailItem
                alt="pin"
                icon="/icons/pin.svg"
                label={location}
              />
              <EventDetailItem alt="mode" icon="/icons/mode.svg" label={mode} />
              <EventDetailItem
                alt="audience"
                icon="/icons/audience.svg"
                label={audience}
              />
            </section>

            {/* agenda */}
            <EventAgenda agendaItem={agenda} />

            <section className="">
              <h2>Anout the Organizer</h2>
              <p>{organizer}</p>
            </section>

            <EventTags tags={JSON.parse(tags[0])} />
          </div>

          {/* right - booking From */}
          <aside className="booking">
            <div className="signup-card">
              <h2>Book slot</h2>
              {booking > 10 ? (
                <p className="text-sm">
                  Join {booking} pepole who have already booked their slot{" "}
                </p>
              ) : (
                <p className="text-sm">Be the first to book your slot!</p>
              )}
              <BookEvent eventId={event._id} slug={slug} />
            </div>
          </aside>
        </div>

        <div className="flex w-full flex-col gap-4 pt-20">
          <h2>Similar Events</h2>
          <div className="events">
            {similarEvents.length > 0 &&
              similarEvents.map((similarEvent: IEvent) => (
                <EventCard key={similarEvent.title} {...similarEvent} />
              ))}
          </div>
        </div>
      </section>
    </Suspense>
  );
};

export default EventDetail;
