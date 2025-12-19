// import LessonTiming from '../components/Footer';
import LessonTiming from '../components/lessonTiming';
export default function Lesson() {
  return (
    <>
      <div style={{
        display: "flex",
        justifyContent: "center",
        margin: "0",
        padding: "0"
      }}>
        <div style={{
          maxWidth: "900px",
          margin: "2rem",
          textAlign: "left",
          fontFamily: "Arial, sans-serif",
          lineHeight: 1.6,
          fontSize: "18px"
        }}>

          <h1 style={{ textAlign: "center", color: "#2a4d8f" }}>
            Lesson Plan – Introduction to Hypertext
          </h1>

          <h2 style={{ textAlign: "center", color: "#2a4d8f" }}>
            The Power of Tags in HTML
          </h2>

          <p>
            Today we introduce one of the most important superpowers in web development:
            <strong> hypertext</strong>. Hypertext lets your webpage jump and connect to
            other pages all over the internet. But like a good story, every tag that opens
            must also close — otherwise the browser gets confused.
          </p>

          <p>
            Think of HTML tags like doors:
            You open a door with <code>&lt;tag&gt;</code> and you must close it with
            <code>&lt;/tag&gt;</code>. Forgetting to close a tag is like leaving every
            door in your house wide open — eventually something will go wrong.
          </p>

          <h2 style={{ color: "#2a4d8f" }}>The Anchor Tag: The Heart of Hypertext</h2>

          <p>
            The <code>&lt;a&gt;</code> tag is one of the most powerful tools in HTML.
            It creates links that allow students, teachers, and people worldwide to
            jump instantly to another page.
          </p>

          <div
            style={{
              background: "#f0f6ff",
              padding: "15px",
              borderRadius: "8px",
              margin: "20px 0",
              borderLeft: "6px solid #2a4d8f",
              fontFamily: "monospace",
              whiteSpace: "pre-wrap"
            }}
          >
            {`<a href=byu.edu">Visit Example</a>`}
          </div>

          <p>
            Notice how it <strong>opens</strong> with <code>&lt;a&gt;</code> and
            <strong> closes</strong> with <code>&lt;/a&gt;</code>. Without the closing tag,
            everything after it might accidentally become a link.
          </p>

          <h2 style={{ color: "#2a4d8f" }}>Opening a Page in the Same Tab</h2>

          <p>By default, anchor tags open in the same browser tab:</p>

          <div
            style={{
              background: "#f0f6ff",
              padding: "15px",
              borderRadius: "8px",
              margin: "20px 0",
              borderLeft: "6px solid #2a4d8f",
              fontFamily: "monospace",
              whiteSpace: "pre-wrap"
            }}
          >
            {`<a href="https:byu.edu">Open in Same Tab</a>`}
            <br />
            <a href="https:byu.edu/" >BYU</a>
          </div>

          <h2 style={{ color: "#2a4d8f" }}>Opening a Page in a New Tab</h2>

          <p>
            To open a link in a new tab, add the <code>target="_blank"</code> property:
          </p>

          
          <div
            style={{
              background: "#f0f6ff",
              padding: "15px",
              borderRadius: "8px",
              margin: "20px 0",
              borderLeft: "6px solid #2a4d8f",
              fontFamily: "monospace",
              whiteSpace: "pre-wrap"
            }}
          >
            {`<a href="independence.provo.edu/school-info/" target="_blank">Open in New Tab</a>`}
            <br/>
            <a href="https:byu.edu/" target="_blank">Open Site in a new tab</a>
          </div>

          <p>
            High-school students love this trick because it makes the link feel like it
            has superpowers.
          </p>

          <h2 style={{ color: "#2a4d8f" }}>Final Thought to Your Students</h2>

          <p>
            Hypertext is not just about clicking links — it's about building connections
            between ideas. The moment you learn to control it is the moment you stop
            browsing the web and start creating it.
          </p>

          <p><strong>Always remember: every tag you open must also be closed.</strong></p>

          <LessonTiming />
        </div>
      </div>


    </>
  )
}