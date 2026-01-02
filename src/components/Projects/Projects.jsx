import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import ProjectCard from "./ProjectCard";

import ecommerce_app from "../../assets/ecommerce-app.mp4";
import giphy from "../../assets/giphy.mp4";
import airbnb from "../../assets/airbnb.mp4";
import cart from "../../assets/cartApp.mp4";
import recipe from "../../assets/recipe.mp4";
import calc from "../../assets/calc.mp4";
import resto from "../../assets/ahilyanagar.mp4";
import weather from "../../assets/riseontop.mp4";

const Projects = () => {
  return (
    <HelmetProvider>
      <div id="Projects" className="p-10 md:p-24 text-white text-center">

        {/* ---------------------- SEO ------------------------ */}
        <Helmet>
          <title>Projects | Tejaswini Marathe | MERN Stack Developer</title>

          <meta 
            name="description" 
            content="Explore projects built by Tejaswini Marathe including ecommerce app, Giphy clone, restaurant website, weather app, calculator, and more using React, Next.js, and MongoDB."
          />

          <meta 
            name="keywords" 
            content="web developer projects, react projects, nextjs projects, portfolio projects, MERN stack developer projects, Tejaswini Marathe projects"
          />

          <link 
            rel="canonical" 
            href="https://portfolio-iota-silk-27.vercel.app/#projects"
          />

          {/* OpenGraph for social media */}
          <meta property="og:title" content="Projects — Tejaswini Marathe" />
          <meta 
            property="og:description" 
            content="A complete collection of modern web development projects built using React, Next.js, MongoDB, and APIs." 
          />
          <meta 
            property="og:url" 
            content="https://portfolio-iota-silk-27.vercel.app/#projects" 
          />
          <meta property="og:type" content="website" />

          {/* Twitter Preview */}
          <meta name="twitter:title" content="Projects — Tejaswini Marathe" />
          <meta 
            name="twitter:description" 
            content="Real-world full-stack and frontend projects built using modern JavaScript technologies." 
          />
        </Helmet>
        {/* ----------------------------------------------------- */}

        <h1 className="text-2xl md:text-4xl font-bold">Projects</h1>

        <div className="py-12 px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          <ProjectCard
            title="Mini Ecommerce App"
            main="A full-featured e-commerce application built using Next.js with integrated payment gateway and product management."
            src={ecommerce_app}
            codeLink="https://github.com/tejaswinimarathe/nextjs-expressjs-ecom"
          />

          <ProjectCard
            title="Giphy Clone"
            main="A clone of the Giphy platform that allows users to search and view trending GIFs using the Giphy API."
            src={giphy}
            demoLink="https://react-projects-51w1.vercel.app/"
            codeLink="https://github.com/tejaswinimarathe/react-projects/tree/main/giphy-clone"
          />

          <ProjectCard
            title="Cart App"
            main="A simple shopping cart app demonstrating state management and product listing functionality."
            src={cart}
            demoLink="https://react-cart-2-three.vercel.app/"
            codeLink="https://github.com/tejaswinimarathe/react-cart"
          />

          <ProjectCard
            title="Airbnb Clone"
            main="A clone of Airbnb including property listing, booking, and responsive design using Express.js & MongoDB."
            src={airbnb}
            demoLink="https://airbnb-project-five-phi.vercel.app/listings"
            codeLink="https://github.com/tejaswinimarathe/airbnb_project"
          />

          <ProjectCard
            title="Recipe App"
            main="A modern recipe app that allows users to search and view recipes using an external food API."
            src={recipe}
            demoLink="https://react-projects-enmq.vercel.app/"
            codeLink="https://github.com/tejaswinimarathe/react-projects/tree/main/recipe-app"
          />

          <ProjectCard
            title="Calculator App"
            main="A basic calculator built with React, supporting standard arithmetic operations and responsive UI."
            src={calc}
            demoLink="https://react-projects-vsiw.vercel.app/"
            codeLink="https://github.com/tejaswinimarathe/react-projects/tree/main/calculator"
          />

          <ProjectCard
            title="Blog Website"
            main="Discover Ahilyanagar - Travel and Local guide."
            src={resto}
            demoLink="https://www.blogger.com/u/1/blog/posts/7660783398842591167"
            codeLink="https://github.com/tejaswinimarathe/react-projects/tree/main/resturant-website"
          />

          <ProjectCard
            title="Blog Website"
            main="A riseontop blogging website of motivational blogs"
            src={weather}
            demoLink="https://riseontop.com/"
            codeLink="https://github.com/tejaswinimarathe/react-projects/tree/main/weather-app"
          />
        </div>

      </div>
    </HelmetProvider>
  );
};

export default Projects;
