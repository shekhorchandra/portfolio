import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Mobile Application Developer (Internship → Jr. App Developer)</h4>
                <h5>QBitTech</h5>
              </div>
              <h3>May 2025 – Nov 2025</h3>
            </div>
            <p>
              Planned requirements, designed and developed mobile applications, handled API integration, tested and debugged features, and supported deployment and maintenance.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Jr. Mobile Application Developer (Flutter)</h4>
                <h5>Betopia Group</h5>
              </div>
              <h3>Dec 2025 – Running</h3>
            </div>
            <p>
              Built responsive Android and iOS apps, wrote clean Dart code, integrated REST APIs and backend services, improved performance, and maintained existing applications with Git and GitHub.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
