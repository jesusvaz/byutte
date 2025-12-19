import React from "react";

export default function LessonTimeTable() {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontFamily: "Arial, sans-serif",
        fontSize: "18px",
        marginTop: "1rem"
      }}
    >
      <thead>
        <tr>
          <th style={{ textAlign: "left", padding: "8px" }}>Lesson Section</th>
          <th style={{ textAlign: "left", padding: "8px" }}>Estimated Time</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ padding: "8px" }}>1. Warm-up: What is Hypertext?</td>
          <td style={{ padding: "8px" }}>5 minutes</td>
        </tr>

        <tr>
          <td style={{ padding: "8px" }}>2. Importance of Closing Tags</td>
          <td style={{ padding: "8px" }}>7 minutes</td>
        </tr>

        <tr>
          <td style={{ padding: "8px" }}>
            3. Anchor Tag Structure (&lt;a&gt; &lt;/a&gt;)
          </td>
          <td style={{ padding: "8px" }}>8 minutes</td>
        </tr>

        <tr>
          <td style={{ padding: "8px" }}>4. Opening Links in the Same Tab</td>
          <td style={{ padding: "8px" }}>4 minutes</td>
        </tr>

        <tr>
          <td style={{ padding: "8px" }}>
            5. Opening Links in a New Tab (target="_blank")
          </td>
          <td style={{ padding: "8px" }}>6 minutes</td>
        </tr>

        <tr>
          <td style={{ padding: "8px" }}>
            6. Teacher Demonstration of Good vs. Bad HTML
          </td>
          <td style={{ padding: "8px" }}>5 minutes</td>
        </tr>

        <tr style={{ background: "#f0f6ff" }}>
          <td style={{ padding: "8px", fontWeight: "bold" }}>
            7. Student Practice — Creating 5 Hyperlinks
          </td>
          <td style={{ padding: "8px", fontWeight: "bold" }}>12 minutes</td>
        </tr>

        <tr>
          <td style={{ padding: "8px" }}>8. Class Reflection & Questions</td>
          <td style={{ padding: "8px" }}>5 minutes</td>
        </tr>

        <tr style={{ background: "#e8ffe8" }}>
          <td style={{ padding: "8px", fontWeight: "bold" }}>
            Total Estimated Time
          </td>
          <td style={{ padding: "8px", fontWeight: "bold" }}>52 minutes</td>
        </tr>
      </tbody>
    </table>
  );
}
