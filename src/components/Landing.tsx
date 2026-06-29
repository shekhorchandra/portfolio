import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              SHEKHOR
              <br />
              <span>CHANDRA SAHA</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Mobile Application</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Developer</div>
              <div className="landing-h2-2">Flutter</div>
            </h2>
            <h2>
              <div className="landing-h2-info">REST APIs</div>
              <div className="landing-h2-info-1">Firebase</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
