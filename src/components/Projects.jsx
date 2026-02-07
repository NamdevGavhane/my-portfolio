import Project_prop from "./Project_prop";
import { SiMongodb, SiExpress, SiNodedotjs } from "react-icons/si";

import {
  Expense_Tracker,
  Portfolio,
  Space_Blog,
  Jobby_App
} from "../constants/Constant";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import {
  SiReact,
  SiTailwindcss,
  SiVite,
  SiHtml5,
  SiCss3,
  SiJavascript,
} from "react-icons/si";

const Projects = () => {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <section
      id="projects"
      className="EXPERIENCE p-5 mx-20 min-h-screen font-['Poppins']  max-sm:p-2 max-sm:mx-5"
    >
      <div className="WRAPPER mt-10" data-aos="fade-down">
        <h1 className="text-[#00040f] dark:text-slate-300 text-center font-extrabold text-5xl mb-5  max-sm:text-4xl  ">
          Projects
        </h1>

        <div
          className="PROJECTS mt-16 grid gap-10 grid-cols-2 max-sm:grid-cols-1"
          data-aos="zoom-out-down"
        >
          <Project_prop
            title="Portfolio Website"
            para="Personal portfolio website created with react and Tailwind CSS"
            img={Portfolio}
            // link="https://personal-portfolio-main-black.vercel.app/"
            github_link="https://github.com/NamdevGavhane/Personal-Portfolio-main"
            react={
              <Tooltip title="React" arrow>
                <IconButton>
                  <SiReact className="dark:text-slate-200 text-black" />
                </IconButton>
              </Tooltip>
            }
            tailwindcss={
              <Tooltip title="TailWind CSS" arrow>
                <IconButton>
                  <SiTailwindcss className="dark:text-slate-200 text-black" />
                </IconButton>
              </Tooltip>
            }
            vite={
              <Tooltip title="Vite" arrow>
                <IconButton>
                  <SiVite className="dark:text-slate-200 text-black" />
                </IconButton>
              </Tooltip>
            }
          />
    <Project_prop
  title="AI Image Generator"
  para="A real-time AI Image Generator application built using the MERN stack and AI APIs to generate high-quality images from text prompts."
  img={Jobby_App}
  link="https://chat-application-beige-rho.vercel.app/"
  github_link="https://github.com/NamdevGavhane/Ai-image-Genratore"
  react={
    <Tooltip title="React" arrow>
      <IconButton>
        <SiReact className="dark:text-slate-200 text-black" />
      </IconButton>
    </Tooltip>
  }
  nodejs={
    <Tooltip title="Node.js" arrow>
      <IconButton>
        <SiNodedotjs className="dark:text-slate-200 text-black" />
      </IconButton>
    </Tooltip>
  }
  express={
    <Tooltip title="Express.js" arrow>
      <IconButton>
        <SiExpress className="dark:text-slate-200 text-black" />
      </IconButton>
    </Tooltip>
  }
  mongodb={
    <Tooltip title="MongoDB" arrow>
      <IconButton>
        <SiMongodb className="dark:text-slate-200 text-black" />
      </IconButton>
    </Tooltip>
  }
/>

         <Project_prop
  title="Locatesy"
  para="A full-stack web application for seamless property listing, booking, and user management."
  img={Space_Blog}
  github_link="https://github.com/NamdevGavhane/Online-Property-Management-System"
  react={
    <Tooltip title="React" arrow>
      <IconButton>
        <SiReact className="dark:text-slate-200 text-black" />
      </IconButton>
    </Tooltip>
  }
  nodejs={
    <Tooltip title="Node.js" arrow>
      <IconButton>
        <SiNodedotjs className="dark:text-slate-200 text-black" />
      </IconButton>
    </Tooltip>
  }
  express={
    <Tooltip title="Express.js" arrow>
      <IconButton>
        <SiExpress className="dark:text-slate-200 text-black" />
      </IconButton>
    </Tooltip>
  }
  mongodb={
    <Tooltip title="MongoDB" arrow>
      <IconButton>
        <SiMongodb className="dark:text-slate-200 text-black" />
      </IconButton>
    </Tooltip>
  }
/>

 https://github.com/NamdevGavhane/Personal-Portfolio-main
            
        </div>
      </div>
    </section>
  );
};
export default Projects;
