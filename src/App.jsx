import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Footer from "./components/Footer/Footer";
import Home from "./components/Home/Home";
import Navbar from "./components/Navbar/Navbar";
import Projects from "./components/Projects/Projects";
import { Helmet, HelmetProvider } from 'react-helmet-async';

function App() {
  return (
    <HelmetProvider>
      <>
        <Helmet>
          <title>Web Developer Portfolio | Full-Stack Developer | Tejaswini</title>
          <meta
            name="description"
            content="Modern web developer portfolio of Tejaswini Marathe – Full-Stack Developer skilled in React.js, Node.js, JavaScript, and responsive web design.View Projects."
          />
          <link rel="canonical" href="https://portfolio-iota-silk-27.vercel.app/" />
        </Helmet>

        <div className="bg-[#171d32] h-auto w-full overflow-hidden ">
          <Navbar />
          <Home />
          <About />
      
          <Projects />
          <Footer />
        </div>
      </>
    </HelmetProvider>
  );
}

export default App;
