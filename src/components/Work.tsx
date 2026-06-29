import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "GrowUP Agro Tech",
    category: "Flutter • REST API • Firebase",
    tools: "Flutter, Firebase, REST API, SharedPreferences, Payment Gateway",
    description:
      "Developed and published an investment and farming management app for investors and agro project tracking.",
  },
  {
    title: "Yepp Ads",
    category: "Flutter • REST API • Auth",
    tools: "Flutter, REST API, SharedPreferences, Firebase Auth, In-App Purchase",
    description:
      "Built a cross-platform app for discovering and managing promotional offers, coupons, and advertising campaigns.",
  },
  {
    title: "DCOV Thesis",
    category: "Deep Learning • Transfer Learning",
    tools: "Python, CNN, Transfer Learning, Chest X-ray Analysis",
    description:
      "Developed a deep learning-based approach for COVID-19 detection from chest X-ray images.",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index + 1).padStart(2, "0")}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Highlights</h4>
                <p>{project.tools}</p>
                <p>{project.description}</p>
              </div>
              <WorkImage image="/images/placeholder.webp" alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
