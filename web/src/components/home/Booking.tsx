import { CalScheduler } from "./CalScheduler";

type BookingOption = { title: string; url: string };

const defaultBooking: BookingOption = {
  title: "Book on Cal.com",
  url: "https://cal.com/artmedia-advertisement-odfdfx/campaign-consultation",
};

export function Booking({ links }: { links: BookingOption[] }) {
  const options = links.length > 0 ? links : [defaultBooking];
  const calendarPath = new URL(options[0].url).pathname.replace(/^\//, "");
  return (
    <section id="book" className="w-full">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display font-bold tracking-tight text-[#0A0A0A]">
          Meet the planning{" "}
          <span className="font-serif-accent font-normal italic text-[#1668B2]">
            team
          </span>
        </h2>
        <p className="font-sans mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
          Pick a date and time that works for you. You’ll receive a calendar invitation and can reschedule anytime.
        </p>
      </div>
      {links.length > 0 && (
        <div className="link-row justify-center">
          {links.map((link) => (
            <a className="action-link" key={link.url} href={link.url}>
              {link.title} ↗
            </a>
          ))}
        </div>
      )}
      <CalScheduler calLink={calendarPath} />
    </section>
  );
}
