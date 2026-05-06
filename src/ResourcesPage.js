import React, { useEffect, useState } from "react";
import "./ResourcesPage.css";

const categoryImages = {
  Communication: "/images/communication.png",
  Discipline: "/images/discipline.png",
  District: "/images/district.png",
  "Grading & Report Cards": "/images/grading.png",
  Hubs: "/images/hubs.jpg",
  "Instructional Expectations": "/images/instruction.png",
  MTSS: "/images/mtss.png",
  PLC: "/images/plc.png",
  "Professional Development": "/images/pd.png",
  "Safety & Security": "/images/safety.png",
  Schedules: "/images/schedules.png",
  "Staff Procedures": "/images/procedures.png",
};

function ResourcesPage() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/v1/resources")
      .then((res) => res.json())
      .then((data) => setResources(data))
      .catch((err) => console.error("Error fetching resources:", err));
  }, []);

  const groupedResources = resources.reduce((groups, resource) => {
    const categoryName = resource.category?.name || "Uncategorized";

    if (!groups[categoryName]) {
      groups[categoryName] = [];
    }

    groups[categoryName].push(resource);
    return groups;
  }, {});

  return (
    <div className="resources-page">
      <header className="resources-header">
        <h1>Staff Resources Hub</h1>
        <p>Quick access to district resources, procedures, expectations, and support links.</p>
      </header>

      <div className="category-grid">
        {Object.entries(groupedResources).map(([categoryName, categoryResources]) => (
          <div className="category-card" key={categoryName}>
            <img
              src={categoryImages[categoryName] || "/images/default.jpg"}
              alt={categoryName}
              className="category-image"
            />

            <div className="category-content">
              <h2>{categoryName}</h2>
              <p className="resource-count">
                {categoryResources.length} resources
              </p>

              <div className="resource-list">
                {categoryResources.map((resource) => (
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-link-card"
                    key={resource.id}
                  >
                    <h3>{resource.title}</h3>
                    <p>{resource.description}</p>

                    <div className="resource-meta">
                      <span>{resource.audience}</span>
                      <span>{resource.createdAt}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResourcesPage;