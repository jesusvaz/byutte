import Link from "next/link";
import Sample from '../components/sampleClass'
// import Footer from '../components/Footer';



function page() {

  return (
    <>
      <Link
        href="/"
        className="text-cyan-600 hover:text-cyan-400 font-medium"
      >
        ← Home
      </Link>
      <Sample />
    </>
  )
}

export default page
