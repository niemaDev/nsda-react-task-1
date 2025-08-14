import DuaCard from "../components/DuaCard.jsx";
import { DUAS } from "../data/duas.js";

export default function Duas() {
  return (
    <section className="list">
      {DUAS.map((d) => (
        <DuaCard key={d.id} textAr={d.ar} source={d.source} />
      ))}
    </section>
  );
}
