import React from "react";

export default function Course({ course }) {
  // حساب مجموع الساعات أو التمارين باستخدام reduce
  const totalExercises = course.parts.reduce((sum, part) => sum + part.exercises, 0);

  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "20px", borderRadius: "8px", background: "#fcfcfc" }}>
      <h2>{course.name}</h2>
      <ul>
        {course.parts.map((part) => (
          <li key={part.id} style={{ margin: "5px 0" }}>
            {part.name}: <strong>{part.exercises} تمرين/ساعة</strong>
          </li>
        ))}
      </ul>
      <p style={{ fontWeight: "bold", color: "#2e6f40", fontSize: "16px" }}>
        📊 إجمالي عدد التمارين: {totalExercises}
      </p>
    </div>
  );
}