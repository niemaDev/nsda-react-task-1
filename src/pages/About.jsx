export default function About() {
  return (
    <section style={{ maxWidth: 720, margin: "0 auto" }}>
      <h2>About</h2>
      <p>
        This simple app shows a couple of “Dua of the Day” cards. It’s built with React
        and Vite. The Arabic text is set right-to-left, and the selection changes
        daily using a small date-based seed so it stays the same for everyone on the
        same day.
      </p>
    </section>
  );
}
