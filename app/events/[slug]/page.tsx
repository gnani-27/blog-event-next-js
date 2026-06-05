import EventDetail from "@/components/EventDetail";
import { Suspense } from "react";

const EventDetailsPage = async ({ params }: { params: { slug: string } }) => {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <EventDetail slug={params.slug} />
      </Suspense>
    </main>
  );
};
export default EventDetailsPage;
