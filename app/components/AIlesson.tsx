import Link from "next/link";
export default function LessonPlanVoiceAI() {
  return (
    <main className="min-h-screen bg-slate-50 p-8 text-slate-900">
    <Link
      href="/"
      className="text-cyan-600 hover:text-cyan-400 font-medium"
    >
      ← Home
    </Link>
      <section className="max-w-5xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-bold mb-2">
            Lesson Plan: Creating a Voice-Enabled HTML Page Using AI Prompts
          </h1>
          <p className="text-base">
            This lesson teaches students how to use an AI prompt to generate an
            HTML web page that lists English voices in a table and plays audio
            using a speaker button powered by the Web Speech API.
          </p>
        </header>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Lesson Objective</h2>
        <p>
          Students will learn prompt engineering fundamentals, understand
          HTML table structure, apply JavaScript text-to-speech, and modify
          CSS hover styles for interactive UI elements.
        </p>
      </section>

      <section className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded">
        <h2 className="text-2xl font-semibold mb-2">Prompt Used</h2>
        <p className="italic">
          Create a HTML web page with a list of voices in English inside of a
          table and with an action button that plays the following "Welcome
          to Artificial Intelligence class 2026" using a prompt. Use a
          speaker icon on the voice action button that must be clear and cyan
          color on hover.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">
          Lesson Schedule (Estimated Time)
        </h2>


        <div className="overflow-x-auto">
          <table className="w-full border border-slate-300 bg-white rounded-lg overflow-hidden">
            <thead className="bg-sky-500 text-white">
              <tr>
                <th className="p-3 text-left">Lesson Section</th>
                <th className="p-3 text-left">Description</th>
                <th className="p-3 text-left">Estimated Time</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-3">Introduction to AI Prompting</td>
                <td className="p-3">
                  Discuss how AI uses natural language prompts to generate
                  code and identify required features in the prompt.
                </td>
                <td className="p-3">10 minutes</td>
              </tr>
              <tr className="border-t bg-slate-50">
                <td className="p-3">Code Structure Review</td>
                <td className="p-3">
                  Analyze the generated code and identify HTML, CSS, and
                  JavaScript sections including the Web Speech API.
                </td>
                <td className="p-3">15 minutes</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">Hands-On Practice</td>
                <td className="p-3">
                  Students run the code, test speaker buttons, and listen to
                  different English voices.
                </td>
                <td className="p-3">20 minutes</td>
              </tr>
              <tr className="border-t bg-slate-50">
                <td className="p-3">Prompt Reflection</td>
                <td className="p-3">
                  Discuss how modifying prompt wording changes AI-generated
                  results.
                </td>
                <td className="p-3">10 minutes</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">Challenge Activity</td>
                <td className="p-3">
                  Students update the CSS to change the speaker button hover
                  color to a new color of their choice.
                </td>
                <td className="p-3">10 minutes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Challenge</h2>
        <p>
          Change the hover color of the speaker button (for example: green,
          purple, or orange) while keeping the audio functionality working
          correctly.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Assessment</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Student explains what the AI prompt is requesting</li>
          <li>Student identifies HTML, CSS, and JavaScript sections</li>
          <li>Student successfully changes the hover color of the button</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Key Takeaway</h2>
        <p>
          Clear prompts produce better AI-generated results, but understanding
          and modifying the output is what develops real-world developer
          skills.
        </p>
      </section>
      < section>
      <h1>Sample Prompt Acivity</h1>
      <p>
        Create a HTML web page with a list of voices in English inside of a table and with an action button 
        that plays the following "Welcome to Artificial Intelligence class 2026". 
        Use a speaker icon on the voice action button.
      </p>
      </section>
    </main>


  );
}