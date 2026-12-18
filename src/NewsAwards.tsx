import FooterNav from "./FooterNav";

export default function NewsAwards() {
  return (
    <>
      <FooterNav
        links={[
          { label: "Winter Conference", id: "winter-conference" },
          { label: "Hall of Fame", id: "hall-of-fame" }
        ]}
      />
      <div id="winter-conference" className="EventsAwards mt-[80px] max-w-5xl mx-auto p-6">
        <section className="mb-20">
          <h2 className="font-bold mb-4 text-center text-3xl">Winter Conference</h2>
          <div className="mx-auto text-gray-800 bg-white bg-opacity-90 rounded p-4 text-lg leading-relaxed mb-3">
            The annual GLR winter conference will be held at The Ohio State University on February 20th!<br /><br />
            The event will consist of break out rooms to meet professionals, learn more about your sport, and a banquet to recognize all the achievments we've made as a region and the people and/or team members nominated for banquet awards! We hope to see you there!
          </div>
        </section>

        <div id="hall-of-fame" className="mb-20"></div>
        <section className="mb-20">
          <h2 className="font-bold mb-4 text-center text-3xl">Team Great Lakes Hall of Fame</h2>
          <div className="mx-auto text-gray-800 bg-white bg-opacity-90 rounded p-4 text-lg leading-relaxed mb-3">
            Know someone who competed in the Great Lakes Region that deserves to be recognized for their contribution? Nomintae them to be inducted into the GLR Hall of Fame! The link below will direct you to the Google Form to submit your nominations.
          </div>
          <div className="flex justify-center">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfrq3RxvDNTGTP7zLicajVchEMXIr1hS_G7C_tzd2YDNP3jtQ/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand hover:bg-brand/85 text-white font-bold rounded shadow px-6 py-3 transition-colors text-lg"
            >
              Submit a Nomination
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
