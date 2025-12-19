import Link from "next/link";
import Image from "next/image";
import Hero from '../public/logos/byu_hero.png'
import Teacher from '../public/techerY.jpg'
import Footer from './components/Footer'
import Subjects from '../public/logos/codeDices.png'
import OtherSubjects from '../public/logos/OtherLanguages.png'

import { MdBookOnline } from "react-icons/md";
// linked in https://www.linkedin.com/in/jesus-vazquez-4745641a/
// https://www.linkedin.com/in/jesus-vazquez-4745641a/
// Python,PHP,Java,COBOL,Window Forms
export const metadata = {
  title: "JAVC",
  description: "Welcome Jesus Antonio Vazquez Carrillo website.",
};

export default function Home() {


  return (
    <div>
      <div className="text-2xl font-bold mb- flex-1 flex items-center justify-center"></div>
      <div className="text-2xl font-bold mb- flex-1 flex items-center justify-center">
        <h1>Technology & Engineering Education: Teaching - BS</h1>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <Image
            src={Hero}
            alt="BYU"
            width={500}
            height={200}
            className="object-cover"
          />
        </div>
      </div>

      <section className="max-w-6xl mx-auto px-4 py-12 flex flex-col md:flex-row md:space-x-8 space-y-8 md:space-y-0 flex-grow">
        {/* Left Text */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-4">Teaching & Working Experience</h2>
          <div className="text-gray-700 leading-relaxed">
            <h3>
              Introduction
            </h3>
            Dear Members of the Recruitment Board,
            My name is Jesus Antonio Vazquez Carllo  and I graduated from Brigham Young University as a Technology Teacher.
            I’ve had the privilege of teaching in a Middle School at Dixon Middle School as well as at Independence High School. During my study teaching degree
            experiences that gave me firsthand insight into how students learn, what motivates them, and how technology can truly
            empower their education.
            Beyond the classroom.
            <h3>
              Work Experience
            </h3>
            In addition to my education, I have professional experience as a software engineer with multiple organizations,
            including a Fortune 500 company Ancestry.com, as well as Q90, Accountix, and Leiva Tech.
            These experiences have provided me with firsthand insight into how the skills taught in the classroom directly translate
            into real-world workforce opportunities.
            {/* <h3>
            Experience
            </h3> */}
            Since 2005, I have worked as a web developer across internet and intranet systems with a clear dual purpose: driving revenue
            growth for the companies I serve and empowering the next generation of professionals with modern web skills. My experience
            spans HTML, JavaScript, React, and Next.js, and I have built a custom web application that allows students to practice and
            master these technologies in a real-world environment. Throughout my career, the solutions I delivered have increased productivity,
            improved operational efficiency, and supported leaders who later advanced to roles such as CEO and CTO. I now bring this same level
            of innovation, problem-solving, and industry insight to help students develop the technical confidence required to sustain themselves,
            become creators, and add value wherever they go. My proven track record in both professional development and student empowerment
            makes me a strong candidate for your institution.
            I also prepared a sample class that demonstrates how I structure lessons, explain concepts, and guide learners
            step-by-step. This example provides a clear view of my instructional approach, my ability to simplify complex ideas, and the
            practical methods I use to help students build confidence in real web development scenarios.
            In addition to my university degree, I hold a degree as a  <strong>Aprogrammer analyst from
              dvanced School of Computing</strong>.
            <table
              style={{
                border: "1px solid black",
                borderCollapse: "collapse",
                marginTop: "2rem",
                marginBottom: "2rem",
              }}
            >
              <tbody>
                <tr>
                  <td style={{ border: "1px solid black", padding: "10px" }}>
                    <MdBookOnline />
                    <Link href="/sampleclass">Sample Class</Link>
                  </td>
                </tr>
                <tr>
                  <td style={{ border: "1px solid black", padding: "10px" }}>
                    <MdBookOnline />
                    <Link href="/ArtificialIntelegence">
                      Artificial Intelligence Class
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>


            I have created an application to learn AI and Web dewvelopment, Next Level Skills aplication — it is an interactive and accessible
            platform built for learners at every level.
            It combines the fundamentals of language and technology with the confidence to innovate. By using it, our students
            will learn not just how to consume technology, but how to design, build, and lead with it.


            <main>
              <h1 className="text-2xl font-bold">
                Lessons are designed to engage students through hands-on practice
              </h1>
              {/* <div className="min-h-screen w-full flex items-center justify-between gap-8 px-8"></div> */}
              <div className="flex items-center justify-between gap-8 px-8 "> 
                <Image
                src={Subjects}
                alt="Teacher Image"
                width={400}
                height={200}
                className="shadow-lg"
              />

              <Image
                src={OtherSubjects}
                alt="Teacher Jesús Vazquez"
                width={400}
                height={200}
                className="shadow-lg"
              />
              </div>
             
          
          <br />

          Mastering tag-oriented HTML is part of the new ABC of the AI era. Students must learn how
          to correctly use HTML elements and understand the role of properties—such as how href defines
          the destination a link will open—while also building skills in CSS for styling, JavaScript for
          interactivity, and modern frameworks like React and Next.js for creating scalable,
          dynamic web applications. Together, these technologies form a strong foundation for digital
          literacy and future careers in a technology-driven world.
          {/* Mastering tag-oriented HTML is part of the new ABC of the AI era. Students must learn how to correctly use HTML
              elements and understand the use of properties whithin such as href define the destination a link will open, building a strong
              foundation for digital literacy and future careers. */}

          {/* &lt;a href="https://byu.edu"&gt;byu.edu&lt;/a&gt;
              <br />
              <Link href="https://byu.edu" target="_blank">
                Visit BYU
              </Link> */}


        </main>

        <h1>
          Personal Communication Skills
        </h1>
        Finally, I would like to mention that I am able to communicate in English, Spanish, and Portuguese, which allows me to connect
        directly with students and families who are not native English speakers. This ensures that the resource is inclusive and
        accessible to most of the student community.

        <div className="flex-1 flex flex-col items-center justify-center rounded-lg overflow-hidden"></div>

        {/* Right Image */}
        <div className="flex-1 flex flex-col items-center justify-center rounded-lg overflow-hidden">


          {/* Link on top */}
          <Link style={{


            borderCollapse: "collapse",
            marginTop: "2rem",
            marginBottom: "2rem",
          }}
            href="https://www.linkedin.com/in/jesus-vazquez-4745641a/"
            target="_blank"
            className="text-blue-600 underline mb-4"
          >
            Find me on Linkedin
          </Link>


          {/* Image below */}
          <Image
            src={Teacher}
            alt="Teacher Image"
            width={200}
            height={200}
            className="shadow-lg"
          />


        </div>



    </div>
        </div >

    <Footer />


      </section >

    </div >

  );
}