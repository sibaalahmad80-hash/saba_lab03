import React, { useState, useEffect } from "react";
import axios from "axios";

// مكون فرعي لعرض تفاصيل الدولة بالكامل عند اختيارها
const CountryDetails = ({ country }) => {
  return (
    <div style={{ marginTop: "15px", padding: "15px", background: "#f9f9f9", borderRadius: "5px", border: "1px dashed #999" }}>
      <h1>{country.name.common} 🗺️</h1>
      <p>🏛️ <strong>العاصمة:</strong> {country.capital?.[0] || "غير متوفرة"}</p>
      <p>📐 <strong>المساحة:</strong> {country.area} كم²</p>
      <h3>🗣️ اللغات الرسمية:</h3>
      <ul>
        {Object.values(country.languages || {}).map((lang, i) => (
          <li key={i}>{lang}</li>
        ))}
      </ul>
      <img src={country.flags?.png} alt="علم الدولة" width="140" style={{ border: "1px solid #ccc", marginTop: "10px" }} />
    </div>
  );
};

export default function Countries() {
  const [countries, setCountries] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    axios.get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then(response => setCountries(response.data))
      .catch(err => console.log(err));
  }, []);

  const filtered = countries.filter(c => 
    c.name.common.toLowerCase().includes(filter.toLowerCase())
  );

  let content;
  if (filter === "") {
    content = <p>ابدأ بكتابة اسم الدولة للبحث...</p>;
  } else if (filtered.length > 10) {
    content = <p style={{ color: "orange", fontWeight: "bold" }}>⚠️ الكثير من النتائج، كن أكثر تحديداً</p>;
  } else if (filtered.length > 1) {
    content = (
      <ul>
        {filtered.map(c => (
          <li key={c.cca3} style={{ padding: "3px 0" }}>{c.name.common}</li>
        ))}
      </ul>
    );
  } else if (filtered.length === 1) {
    content = <CountryDetails country={filtered[0]} />;
  } else {
    content = <p style={{ color: "red" }}>❌ لم يتم العثور على أي دولة مطابقة</p>;
  }

  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px", background: "#fcfcfc" }}>
      <h1>معلومات الدول 🌍</h1>
      <input 
        value={filter} 
        onChange={(e) => setFilter(e.target.value)} 
        placeholder="ابحث عن دولة بالإنجليزية (مثل: Syria, Canada)..." 
        style={{ width: "80%", padding: "8px", fontSize: "14px" }}
      />
      <div>{content}</div>
    </div>
  );
}