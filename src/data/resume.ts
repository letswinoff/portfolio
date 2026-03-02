export const resumeData = {
  basics: {
    name: "Sumit Kumar Sahoo",
    title: "Software Engineer",
    summary: "Full Stack Developer specializing in Java, Spring Boot, and Angular, delivering end-to-end enterprise solutions. Hands-on in microservices, REST integrations, Kafka messaging, and business workflow automation. Passionate about building reliable systems and high-performance applications.",
    location: "Hyderabad, India",
    email: "sumit1905362@gmail.com",
    phone: "+91 7735156611",
    links: [
      { name: "LinkedIn", url: "https://linkedin.com/in/letswioff" },
      { name: "Portfolio", url: "https://github.com/letswinoff" },
      { name: "Leetcode", url: "https://leetcode.com/sumitsahoof5/" },
      { name: "GeeksforGeeks", url: "https://auth.geeksforgeeks.org/user/letswinoff/profile" },
      { name: "HackerRank", url: "https://www.hackerrank.com/letswinoff" }
    ]
  },
  experience: [
    {
      company: "CGI",
      role: "Software Engineer",
      dates: "July 2023 – Present",
      location: "Hyderabad, India",
      bullets: [
        "Decoupled REST call with Kafka-queue, improving system reliability to 100%.",
        "Designed and maintained workflow automation using Camunda, optimizing business process management within the application.",
        "Engineered a rule-engine microservice, reducing business rule configuration time by 90%.",
        "Optimized SQL queries, reducing dashboard latency to 700ms for faster data retrieval.",
        "Delivered over 10 new features, enhancing product functionality.",
        "Resolved 50+ complex bugs and multiple UI issues, significantly enhancing system stability, accessibility, and user experience."
      ],
      metrics: ["100% Reliability", "90% Faster Config", "700ms Latency"]
    },
    {
      company: "RapidSoft Technologies",
      role: "Java Intern",
      dates: "Jan 2023 – June 2023",
      location: "Gurugram, India",
      bullets: [
        "Developed a RESTful Passbook API with Spring Boot to handle user accounts, secure transactions, and real-time balance updates, supporting 10K+ daily transactions with zero data loss.",
        "Built high-performance messaging APIs to retrieve and manage conversations between users, reducing query response time by 40% through optimized query handling in Spring Boot JPA.",
        "Architected a Restful Geofence API with Spring Boot to calculate areas (circle/linestring) using spatial data, delivering precise geolocation insights that improved route monitoring accuracy by 30%."
      ],
      metrics: ["10K+ Daily Txns", "40% Faster Queries", "30% Better Accuracy"]
    },
    {
      company: "RapidSoft Technologies",
      role: "ReactJs Intern",
      dates: "Jan 2022 – June 2022",
      location: "Gurugram, India",
      bullets: [
        "Developed a front-end internal tool in ReactJS to manage and edit vehicle tabulations, improving data accessibility for 50+ users and reducing manual update time by 30%.",
        "Engineered scalable front-end architectures using React.js and JavaScript, optimizing DOM manipulation for faster rendering and delivering a consistent user experience across web and mobile platforms."
      ],
      metrics: ["50+ Users", "30% Less Manual Work"]
    }
  ],
  achievements: [
    {
      title: "AWS Academy Graduate",
      context: "AWS Certified in completion of AWS Academy Graduate.",
      certificateUrl: "https://www.credly.com/badges/1e747f01-5e1d-4614-92bc-1380f13b72ca/public_url"
    },
    {
      title: "Google Cloud Program",
      context: "Successfully Completed the 30 days challenge of Google Cloud Program.",
      certificateUrl: "https://www.cloudskillsboost.google/public_profiles/1e9258af-bc80-4108-aae5-f36ff76ad2c4"
    }
  ],
  projects: [
    {
      title: "TextUtils",
      stack: "HTML, CSS, JavaScript, ReactJS, React-Router, Bootstrap",
      sourceUrl: "https://github.com/letswinoff/TextUtils-ReactApp",
      liveUrl: "https://textutils-29n21.netlify.app/",
      bullets: [
        "A Utility App where the user can convert the text according to their convenience, as well as count their words and characters.",
        "Used the concept of Router. Also used useState Hooks for enabling Dark Mode."
      ]
    },
    {
      title: "NewsIndia",
      stack: "HTML, CSS, JavaScript, ReactJS, React Hooks NewsAPI, Bootstrap",
      sourceUrl: "https://github.com/letswinoff/NewsIndia",
      liveUrl: "https://user-images.githubusercontent.com/61936289/146638904-677b2c36-5c45-4521-bc89-3e3bab6ad910.mp4",
      bullets: [
        "A Utility App which shows different categorical News where the user can read news from any category.",
        "Used Bootstrap, HTML and CSS for UI designing and styling, and NewsApi for fetching news.",
        "Also used the concept of React Hooks for using class-based components in my projects."
      ]
    }
  ],
  skills: [
    {
      group: "Backend Technologies",
      skills: ["Java", "Spring Boot", "Hibernate", "JPA"]
    },
    {
      group: "Frontend Technologies",
      skills: ["Angular", "React", "HTML5", "CSS3", "JavaScript"]
    },
    {
      group: "Architecture & Design",
      skills: ["Microservices Architecture", "RESTful APIs"]
    },
    {
      group: "Testing",
      skills: ["JUnit", "Mockito"]
    },
    {
      group: "DevOps & CI/CD",
      skills: ["Jenkins", "CI/CD Pipelines (Basic)", "Docker (Basic)"]
    },
    {
      group: "Databases",
      skills: ["PostgreSQL", "MongoDB"]
    },
    {
      group: "Security & Auth",
      skills: ["Keycloak", "OAuth2"]
    },
    {
      group: "DevOps & Tools",
      skills: ["Git", "GitLab", "Jenkins", "Liquibase"]
    },
    {
      group: "Workflow & BPM",
      skills: ["Kafka", "Camunda"]
    }
  ],
  education: [
    {
      institution: "Kalinga Institute of Industrial Technology",
      degree: "Bachelor of Technology in Computer Science",
      dates: "June 2019 - May 2023",
      location: "Bhubaneswar, Odisha"
    },
    {
      institution: "Delhi Public School",
      degree: "Science",
      dates: "June 2017 - March 2019",
      location: "Rourkela, Odisha"
    }
  ]
};
