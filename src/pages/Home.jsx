import DuaCard from "../components/DuaCard.jsx";
import { DUAS } from "../data/duas.js";

/**
 * Picks the same duas for everyone for the whole day (changes daily)
 * so it feels like a "daily" selection, not random on every refresh.
 */
function pickDaily(count = 2) {
  const today = new Date();
  const seed = Number(`${today.getFullYear()}${today.getMonth()+1}${today.getDate()}`);
  const picks = [];
  let s = (seed * 9301 + 49297) % 233280; // tiny LCG

  while (picks.length < Math.min(count, DUAS.length)) {
    s = (s * 9301 + 49297) % 233280;
    const idx = s % DUAS.length;
    if (!picks.includes(idx)) picks.push(idx);
  }
  return picks.map((i) => DUAS[i]);
}

export default function Home() {
  const todaysDuas = pickDaily(2);

  return (
    <section className="cards">
      {todaysDuas.map((d) => (
        <DuaCard key={d.id} textAr={d.ar} source={d.source} />
      ))}
    </section>
  );
}
