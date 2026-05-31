import React from "react";
import Course from "./components/Course";
import Phonebook from "./components/Phonebook";
import Countries from "./components/Countries";

export default function App() {
  // مصفوفة بيانات المواد الافتراضية الخاصة بالمتطلب الأول
  const courseData = {
    id: 1,
    name: "مقرر تطوير تطبيقات الويب - React 🧪",
    parts: [
      { name: "أساسيات المكونات والمجموعات (Lists)", exercises: 12, id: 1 },
      { name: "التعامل مع النماذج والحالات (Forms & State)", exercises: 9, id: 2 },
      { name: "جلب البيانات والاتصال بالسيرفر (Axios)", exercises: 15, id: 3 }
    ]
  };

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px", fontFamily: "sans-serif", direction: "rtl" }}>
      <h1 style={{ textAlign: "center", color: "#1c3f39", marginBottom: "30px" }}>
        حل وظيفة المختبر الثالث (Lab-03)
      </h1>
      <hr style={{ marginBottom: "30px", opacity: 0.3 }} />
      
      {/* 1. تطبيق معلومات المادة ومجموع الساعات */}
      <Course course={courseData} />

      {/* 2. تطبيق دليل الهاتف التفاعلي */}
      <Phonebook />

      {/* 3. تمرين الدول والبحث الجغرافي المباشر */}
      <Countries />
    </div>
  );
}