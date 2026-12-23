export default function Home() {
  return (
    <main className="landing">
      <section className="landing-content" aria-labelledby="landing-title">
        <p className="landing-brand">NammaTravelAssist</p>
        <h1 id="landing-title">Every journey is better<br />with a helping hand.</h1>
        <p className="landing-description">
          Find a travel companion for yourself or a loved one, or lend a hand to
          someone travelling your way. NammaTravelAssist connects people who need
          support with verified travellers, making journeys feel a little easier
          and more connected.
        </p>
        <p className="landing-notice">
          Our chatbot has moved to the NammaTravelAssist application.
        </p>
        <a className="join-link" href="https://nammatravelassist.com/">
          Join free <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}
