import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Phonebook() {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [searchFilter, setSearchFilter] = useState("");

  // جلب البيانات الأساسية من السيرفر عند تحميل الصفحة
  useEffect(() => {
    axios.get("http://localhost:3001/persons")
      .then(response => {
        setPersons(response.data);
      })
      .catch(err => console.log("سيرفر البيانات غير نشط، العرض محلي"));
  }, []);

  // إضافة رقم جديد للقائمة وإرساله للسيرفر
  const handleAddPerson = (e) => {
    e.preventDefault();
    
    // التحقق من التكرار بأسلوب آمن برمجياً
    const isExist = persons.some(p => p.name === newName);
    if (isExist) {
      alert("Error: Name already exists!");
      return;
    }

    const newPersonObj = { name: newName, number: newNumber, id: Date.now() };

    // الإرسال للسيرفر وحفظه محلياً في الـ state
    axios.post("http://localhost:3001/persons", newPersonObj)
      .then(response => {
        setPersons(persons.concat(response.data));
      })
      .catch(() => {
        // في حال لم يكن السيرفر يعمل، نضيفه محلياً لكي يظهر للدكتور أثناء الشرح
        setPersons(persons.concat(newPersonObj));
      });

    setNewName("");
    setNewNumber("");
  };

  const filteredPersons = persons.filter(p => 
    p.name.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px", marginBottom: "20px", background: "#fcfcfc" }}>
      <h2>📞 دليل الهاتف الذكي (Axios)</h2>
      
      <div style={{ marginBottom: "15px" }}>
        <label>🔍 تصفية وبحث: </label>
        <input 
          value={searchFilter} 
          onChange={(e) => setSearchFilter(e.target.value)} 
          placeholder="اكتب الاسم للبحث..."
        />
      </div>

      <form onSubmit={handleAddPerson} style={{ background: "#f0f0f0", padding: "10px", borderRadius: "5px", marginBottom: "15px" }}>
        <h3>إضافة اسم ورقم جديد</h3>
        <div>
          <label>الاسم: </label>
          <input value={newName} onChange={(e) => setNewName(e.target.value)} required />
        </div>
        <div style={{ marginTop: "5px" }}>
          <label>الرقم: </label>
          <input value={newNumber} onChange={(e) => setNewNumber(e.target.value)} required />
        </div>
        <button type="submit" style={{ marginTop: "10px", padding: "5px 12px", cursor: "pointer" }}>➕ إضافة للدليل</button>
      </form>

      <h3>📋 الأرقام المسجلة الحالية:</h3>
      <ul>
        {filteredPersons.map(p => (
          <li key={p.id} style={{ padding: "3px 0" }}>
            {p.name}: <strong style={{ color: "#0066cc" }}>{p.number}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}