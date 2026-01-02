import React from "react";
import myprofile from "../../assets/my-profile.png";
import TextChange from "../TextChange";
import { Helmet, HelmetProvider } from 'react-helmet-async';

const Home = () => {
  return (
    <>
      <HelmetProvider>
        <Helmet>
          <title>Tejaswini Marathe | MERN Stack Web Developer Portfolio</title>

          <meta 
            name="description" 
            content="Portfolio of Tejaswini Marathe, a MERN Stack Developer skilled in React.js, Node.js, MongoDB, and modern web development. Explore projects, skills." 
          />

          <meta 
            name="keywords" 
            content="web developer portfolio, mern stack developer, react js developer, frontend developer, full stack developer, tejaswini marathe portfolio" 
          />

          <link 
            rel="canonical" 
            href="https://portfolio-iota-silk-27.vercel.app/" 
          />

          {/* SEO Schema */}
          <script type="application/ld+json">
            {`
              {
                "@context": "https://schema.org",
                "@type": "Person",
                "name": "Tejaswini Marathe",
                "jobTitle": "MERN Stack Developer",
                "url": "https://portfolio-iota-silk-27.vercel.app/",
                "image": "https://portfolio-iota-silk-27.vercel.app/my-profile.png",
                "description": "MERN Stack Developer portfolio showcasing React.js, Node.js, MongoDB, and full-stack projects."
              }
            `}
          </script>
        </Helmet>
      </HelmetProvider>

      <div className="text-white flex flex-col md:flex-row justify-center items-center p-10 md:p-20 space-y-10 md:space-y-0">

        {/* Text Section */}
        <div className="md:w-2/4 text-center md:text-left">
          <h1 className="text-3xl md:text-6xl font-bold leading-normal tracking-tighter">
            <TextChange />
          </h1>
          <p className="text-sm md:text-2xl tracking-tight mt-4">
            I am a passionate and enthusiastic SEO Analyst and Web Developer, recently post-graduated with a strong foundation in web development. Proficient in SEO, Html, Css, JavaScript and  React.js, I am eager to contribute my skills and learn in a dynamic development environment.
          </p>
          <button className="mt-6 text-white py-2 px-6 text-sm md:text-lg hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
            <a href="#Footer">Contact Me</a>
          </button>
        </div>

        {/* Image Section */}
        <div className="mt-10 md:mt-0">
          <img
            className="w-40 h-40 md:w-60 md:h-60 object-cover rounded-full mx-auto md:ml-8"
            src={myprofile}
            alt="Tejaswini Marathe web developer portfolio photo"
            style={{
              objectPosition: 'top',
              border:'4px solid #465697'
            }}
          />
        </div>

      </div>
    </>
  );
};

export default Home;
