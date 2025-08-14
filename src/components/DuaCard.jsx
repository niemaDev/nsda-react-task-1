export default function DuaCard({ textAr, source }) {
  return (
    <div className="dua-card">
      <p className="dua-text" dir="rtl" lang="ar">
        {textAr}
      </p>
      <div className="source">
        <span>📚</span>
        <span>{source}</span>
      </div>
    </div>
  );
}
