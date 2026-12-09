import { IntakeForm } from "./IntakeForm";

type BookingOption = { title: string; url: string };

export function Booking({ links }: { links: BookingOption[] }) {
  return (
    <section id="book">
      <h2>Meet the planning team</h2>
      {links.length > 0 ? (
        <>
          <p>Choose a meeting type to see availability in your timezone. Cal.com sends the calendar invitation and manages changes.</p>
          <div className="link-row">
            {links.map(link => <a className="action-link" key={link.url} href={link.url}>{link.title} ↗</a>)}
          </div>
          <details>
            <summary>Request a time from Art Media</summary>
            <IntakeForm mode="meeting" />
          </details>
        </>
      ) : (
        <>
          <p>Send a preferred time in India Standard Time. Our team will confirm availability by email.</p>
          <IntakeForm mode="meeting" />
        </>
      )}
    </section>
  );
}
