const jobs = [
    {
        id: 1,
        title: "Senior Full Stack Developer",
        company: "Tech Innovations Inc.",
        category: "Software Development",
        experience: "Senior Level",
        location: "Remote",
        salary: "$120k - $160k",
        description: "Lead development of scalable web applications using modern technologies.",
        skills: ["JavaScript", "React", "Node.js", "MongoDB", "AWS", "Docker"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "5+ years of full-stack development experience",
            "Expert knowledge of JavaScript, React, and Node.js",
            "Experience with cloud platforms (AWS, Azure, or GCP)",
            "Strong understanding of RESTful APIs and microservices",
            "Proficiency in database design (SQL and NoSQL)"
        ],
        responsibilities: [
            "Design and develop scalable web applications",
            "Lead technical architecture decisions",
            "Mentor junior developers",
            "Collaborate with cross-functional teams",
            "Implement CI/CD pipelines",
            "Ensure code quality through reviews and testing"
        ],
        benefits: ["Health Insurance", "401k Match", "Remote Work", "Unlimited PTO", "Learning Budget"]
    },
    {
        id: 2,
        title: "Data Scientist",
        company: "DataCorp Analytics",
        category: "Data Science",
        experience: "Mid Level",
        location: "Hybrid",
        salary: "$100k - $140k",
        description: "Analyze complex datasets and build predictive models to drive business decisions.",
        skills: ["Python", "Machine Learning", "SQL", "TensorFlow", "Pandas", "Tableau"],
        qualifications: [
            "Master's degree in Data Science, Statistics, or related field",
            "3+ years of data science experience",
            "Strong programming skills in Python and R",
            "Experience with machine learning frameworks",
            "Proficiency in SQL and data visualization tools",
            "Knowledge of statistical analysis and hypothesis testing"
        ],
        responsibilities: [
            "Develop and deploy machine learning models",
            "Analyze large datasets to extract insights",
            "Create data visualizations and dashboards",
            "Collaborate with stakeholders to define requirements",
            "Optimize model performance and accuracy",
            "Present findings to technical and non-technical audiences"
        ],
        benefits: ["Health Insurance", "Stock Options", "Flexible Hours", "Professional Development", "Gym Membership"]
    },
    {
        id: 3,
        title: "DevOps Engineer",
        company: "CloudScale Systems",
        category: "DevOps",
        experience: "Mid Level",
        location: "Remote",
        salary: "$110k - $145k",
        description: "Build and maintain CI/CD pipelines and cloud infrastructure.",
        skills: ["Kubernetes", "Docker", "AWS", "Terraform", "Jenkins", "Python"],
        qualifications: [
            "Bachelor's degree in Computer Science or equivalent experience",
            "3+ years of DevOps or SRE experience",
            "Strong knowledge of containerization (Docker, Kubernetes)",
            "Experience with Infrastructure as Code (Terraform, CloudFormation)",
            "Proficiency in scripting languages (Python, Bash)",
            "Understanding of networking and security best practices"
        ],
        responsibilities: [
            "Design and implement CI/CD pipelines",
            "Manage cloud infrastructure on AWS/Azure/GCP",
            "Automate deployment and scaling processes",
            "Monitor system performance and reliability",
            "Implement security and compliance measures",
            "Troubleshoot production issues"
        ],
        benefits: ["Health Insurance", "Remote Work", "401k", "Annual Bonus", "Tech Stipend"]
    },
    {
        id: 4,
        title: "Cybersecurity Analyst",
        company: "SecureNet Solutions",
        category: "Cybersecurity",
        experience: "Mid Level",
        location: "On-site",
        salary: "$95k - $130k",
        description: "Protect organizational assets by identifying and mitigating security threats.",
        skills: ["Network Security", "SIEM", "Penetration Testing", "Python", "Firewall", "IDS/IPS"],
        qualifications: [
            "Bachelor's degree in Cybersecurity or related field",
            "3+ years of cybersecurity experience",
            "Security certifications (CISSP, CEH, or Security+)",
            "Knowledge of security frameworks (NIST, ISO 27001)",
            "Experience with SIEM tools and threat intelligence",
            "Understanding of network protocols and security"
        ],
        responsibilities: [
            "Monitor security events and incidents",
            "Conduct vulnerability assessments and penetration testing",
            "Implement security controls and policies",
            "Respond to security incidents",
            "Perform security audits and compliance checks",
            "Provide security awareness training"
        ],
        benefits: ["Health Insurance", "Certification Reimbursement", "Bonus", "Parking", "Training Programs"]
    },
    {
        id: 5,
        title: "Cloud Solutions Architect",
        company: "Enterprise Cloud Co.",
        category: "Cloud Computing",
        experience: "Senior Level",
        location: "Hybrid",
        salary: "$140k - $180k",
        description: "Design and implement enterprise-scale cloud solutions.",
        skills: ["AWS", "Azure", "GCP", "Terraform", "Kubernetes", "Microservices"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "6+ years of cloud architecture experience",
            "AWS/Azure/GCP certification (Solutions Architect Professional)",
            "Deep understanding of cloud services and architecture patterns",
            "Experience with multi-cloud and hybrid cloud environments",
            "Strong knowledge of security and compliance in cloud"
        ],
        responsibilities: [
            "Design scalable cloud architectures",
            "Lead cloud migration projects",
            "Provide technical guidance to development teams",
            "Optimize cloud costs and performance",
            "Ensure security and compliance standards",
            "Create architecture documentation and best practices"
        ],
        benefits: ["Health Insurance", "Stock Options", "Flexible Schedule", "Conference Budget", "Relocation Assistance"]
    },
    {
        id: 6,
        title: "Mobile App Developer (iOS)",
        company: "AppMasters Studio",
        category: "Mobile Development",
        experience: "Mid Level",
        location: "Remote",
        salary: "$100k - $135k",
        description: "Develop high-quality iOS applications with excellent user experience.",
        skills: ["Swift", "SwiftUI", "iOS SDK", "Xcode", "REST APIs", "Git"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "3+ years of iOS development experience",
            "Proficiency in Swift and SwiftUI",
            "Experience with iOS frameworks and APIs",
            "Knowledge of App Store submission process",
            "Understanding of mobile UI/UX best practices"
        ],
        responsibilities: [
            "Develop and maintain iOS applications",
            "Implement new features and functionality",
            "Optimize app performance and memory usage",
            "Collaborate with designers and backend developers",
            "Write unit and UI tests",
            "Debug and fix application issues"
        ],
        benefits: ["Health Insurance", "Remote Work", "MacBook Pro", "Unlimited PTO", "Stock Options"]
    },
    {
        id: 7,
        title: "Machine Learning Engineer",
        company: "AI Innovations Lab",
        category: "AI/ML",
        experience: "Senior Level",
        location: "Hybrid",
        salary: "$130k - $170k",
        description: "Build and deploy production-ready machine learning systems.",
        skills: ["Python", "TensorFlow", "PyTorch", "MLOps", "Kubernetes", "AWS"],
        qualifications: [
            "Master's or PhD in Computer Science, AI, or related field",
            "5+ years of machine learning engineering experience",
            "Expert knowledge of ML frameworks (TensorFlow, PyTorch)",
            "Experience deploying ML models to production",
            "Strong programming skills in Python",
            "Knowledge of MLOps practices and tools"
        ],
        responsibilities: [
            "Design and implement ML models and algorithms",
            "Build ML pipelines and infrastructure",
            "Deploy and monitor models in production",
            "Optimize model performance and scalability",
            "Collaborate with data scientists and engineers",
            "Research and implement new ML techniques"
        ],
        benefits: ["Health Insurance", "Stock Options", "Research Time", "Conference Attendance", "Flexible Hours"]
    },
    {
        id: 8,
        title: "QA Automation Engineer",
        company: "Quality First Tech",
        category: "QA/Testing",
        experience: "Mid Level",
        location: "Remote",
        salary: "$85k - $115k",
        description: "Create and maintain automated testing frameworks for web and mobile applications.",
        skills: ["Selenium", "Java", "Python", "Cypress", "Jest", "CI/CD"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "3+ years of QA automation experience",
            "Proficiency in test automation tools (Selenium, Cypress)",
            "Strong programming skills in Java or Python",
            "Experience with API testing and performance testing",
            "Knowledge of CI/CD integration"
        ],
        responsibilities: [
            "Develop and maintain automated test suites",
            "Create test plans and test cases",
            "Perform functional, regression, and integration testing",
            "Integrate tests into CI/CD pipelines",
            "Identify and report bugs and issues",
            "Collaborate with developers to improve quality"
        ],
        benefits: ["Health Insurance", "Remote Work", "401k", "Professional Development", "Flexible Hours"]
    },
    {
        id: 9,
        title: "Database Administrator",
        company: "DataSafe Systems",
        category: "Database",
        experience: "Senior Level",
        location: "On-site",
        salary: "$105k - $140k",
        description: "Manage and optimize enterprise database systems ensuring high availability.",
        skills: ["PostgreSQL", "MySQL", "Oracle", "SQL Server", "MongoDB", "Redis"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "5+ years of database administration experience",
            "Expert knowledge of relational databases (PostgreSQL, MySQL, Oracle)",
            "Experience with NoSQL databases",
            "Strong SQL and performance tuning skills",
            "Knowledge of backup, recovery, and disaster recovery"
        ],
        responsibilities: [
            "Install, configure, and maintain database systems",
            "Monitor database performance and optimize queries",
            "Implement backup and recovery procedures",
            "Ensure database security and compliance",
            "Plan and execute database migrations",
            "Provide technical support to development teams"
        ],
        benefits: ["Health Insurance", "Pension Plan", "Bonus", "Certification Training", "Parking"]
    },
    {
        id: 10,
        title: "Network Engineer",
        company: "NetConnect Solutions",
        category: "Network",
        experience: "Mid Level",
        location: "On-site",
        salary: "$90k - $120k",
        description: "Design, implement, and maintain enterprise network infrastructure.",
        skills: ["Cisco", "Routing", "Switching", "Firewall", "VPN", "Network Security"],
        qualifications: [
            "Bachelor's degree in Network Engineering or related field",
            "3+ years of network engineering experience",
            "Cisco certifications (CCNA, CCNP)",
            "Strong knowledge of routing and switching protocols",
            "Experience with firewalls and VPN technologies",
            "Understanding of network security principles"
        ],
        responsibilities: [
            "Design and implement network solutions",
            "Configure and maintain routers, switches, and firewalls",
            "Monitor network performance and troubleshoot issues",
            "Implement network security measures",
            "Document network configurations and procedures",
            "Provide technical support for network-related issues"
        ],
        benefits: ["Health Insurance", "Certification Reimbursement", "401k", "Overtime Pay", "On-call Bonus"]
    },
    {
        id: 11,
        title: "Frontend Developer",
        company: "WebCraft Studios",
        category: "Software Development",
        experience: "Entry Level",
        location: "Remote",
        salary: "$70k - $90k",
        description: "Build responsive and interactive user interfaces for web applications.",
        skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Git"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "1-2 years of frontend development experience",
            "Strong knowledge of HTML, CSS, and JavaScript",
            "Experience with modern frontend frameworks (React, Vue, or Angular)",
            "Understanding of responsive design principles",
            "Familiarity with version control (Git)"
        ],
        responsibilities: [
            "Develop user-facing features",
            "Build reusable components and libraries",
            "Optimize applications for speed and scalability",
            "Collaborate with designers and backend developers",
            "Ensure cross-browser compatibility",
            "Participate in code reviews"
        ],
        benefits: ["Health Insurance", "Remote Work", "Learning Budget", "Flexible Hours", "Mentorship Program"]
    },
    {
        id: 12,
        title: "Backend Developer",
        company: "ServerSide Tech",
        category: "Software Development",
        experience: "Mid Level",
        location: "Hybrid",
        salary: "$95k - $125k",
        description: "Design and develop robust server-side applications and APIs.",
        skills: ["Java", "Spring Boot", "PostgreSQL", "REST APIs", "Microservices", "Docker"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "3+ years of backend development experience",
            "Strong knowledge of Java and Spring framework",
            "Experience with relational databases and SQL",
            "Understanding of RESTful API design",
            "Knowledge of microservices architecture"
        ],
        responsibilities: [
            "Develop and maintain backend services",
            "Design and implement RESTful APIs",
            "Optimize database queries and performance",
            "Implement security and authentication",
            "Write unit and integration tests",
            "Collaborate with frontend developers"
        ],
        benefits: ["Health Insurance", "Stock Options", "Hybrid Work", "401k Match", "Annual Bonus"]
    },
    {
        id: 13,
        title: "AI Research Scientist",
        company: "DeepMind Labs",
        category: "AI/ML",
        experience: "Lead/Principal",
        location: "On-site",
        salary: "$160k - $220k",
        description: "Conduct cutting-edge research in artificial intelligence and machine learning.",
        skills: ["Python", "Deep Learning", "NLP", "Computer Vision", "Research", "Publications"],
        qualifications: [
            "PhD in Computer Science, AI, or related field",
            "5+ years of AI research experience",
            "Strong publication record in top-tier conferences",
            "Expert knowledge of deep learning and neural networks",
            "Experience with NLP or Computer Vision",
            "Strong mathematical and statistical background"
        ],
        responsibilities: [
            "Conduct research in AI and machine learning",
            "Develop novel algorithms and models",
            "Publish research papers in top conferences",
            "Collaborate with research teams",
            "Mentor junior researchers",
            "Present findings at conferences and workshops"
        ],
        benefits: ["Health Insurance", "Stock Options", "Research Budget", "Conference Travel", "Relocation Package"]
    },
    {
        id: 14,
        title: "Site Reliability Engineer",
        company: "UpTime Systems",
        category: "DevOps",
        experience: "Senior Level",
        location: "Remote",
        salary: "$125k - $160k",
        description: "Ensure reliability, scalability, and performance of production systems.",
        skills: ["Linux", "Kubernetes", "Monitoring", "Python", "Terraform", "Incident Management"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "5+ years of SRE or DevOps experience",
            "Strong Linux system administration skills",
            "Experience with container orchestration (Kubernetes)",
            "Knowledge of monitoring and observability tools",
            "Proficiency in scripting and automation"
        ],
        responsibilities: [
            "Maintain system reliability and uptime",
            "Implement monitoring and alerting systems",
            "Respond to and resolve production incidents",
            "Automate operational tasks",
            "Conduct post-mortem analysis",
            "Improve system performance and scalability"
        ],
        benefits: ["Health Insurance", "Remote Work", "On-call Compensation", "Stock Options", "Unlimited PTO"]
    },
    {
        id: 15,
        title: "Security Engineer",
        company: "CyberShield Inc.",
        category: "Cybersecurity",
        experience: "Senior Level",
        location: "Hybrid",
        salary: "$120k - $155k",
        description: "Design and implement security solutions to protect enterprise systems.",
        skills: ["Application Security", "Cloud Security", "Python", "Penetration Testing", "SIEM", "Compliance"],
        qualifications: [
            "Bachelor's degree in Cybersecurity or related field",
            "5+ years of security engineering experience",
            "Security certifications (CISSP, OSCP, or equivalent)",
            "Experience with application and cloud security",
            "Knowledge of security frameworks and compliance",
            "Strong understanding of threat modeling"
        ],
        responsibilities: [
            "Design and implement security architectures",
            "Conduct security assessments and audits",
            "Develop security tools and automation",
            "Respond to security incidents",
            "Provide security guidance to development teams",
            "Stay updated on security threats and trends"
        ],
        benefits: ["Health Insurance", "Certification Budget", "Stock Options", "Flexible Schedule", "Bonus"]
    },
    {
        id: 16,
        title: "Data Engineer",
        company: "BigData Corp",
        category: "Data Science",
        experience: "Mid Level",
        location: "Remote",
        salary: "$105k - $135k",
        description: "Build and maintain data pipelines and infrastructure for analytics.",
        skills: ["Python", "Spark", "Airflow", "SQL", "AWS", "ETL"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "3+ years of data engineering experience",
            "Strong programming skills in Python or Scala",
            "Experience with big data technologies (Spark, Hadoop)",
            "Knowledge of data warehousing and ETL processes",
            "Proficiency in SQL and database design"
        ],
        responsibilities: [
            "Design and build data pipelines",
            "Develop ETL processes",
            "Optimize data storage and retrieval",
            "Ensure data quality and integrity",
            "Collaborate with data scientists and analysts",
            "Implement data governance policies"
        ],
        benefits: ["Health Insurance", "Remote Work", "401k", "Learning Budget", "Flexible Hours"]
    },
    {
        id: 17,
        title: "Android Developer",
        company: "MobileFirst Apps",
        category: "Mobile Development",
        experience: "Mid Level",
        location: "Hybrid",
        salary: "$95k - $130k",
        description: "Create innovative Android applications with excellent performance.",
        skills: ["Kotlin", "Android SDK", "Jetpack Compose", "REST APIs", "Firebase", "Git"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "3+ years of Android development experience",
            "Proficiency in Kotlin and Java",
            "Experience with Android Jetpack components",
            "Knowledge of Material Design guidelines",
            "Understanding of mobile app architecture patterns"
        ],
        responsibilities: [
            "Develop and maintain Android applications",
            "Implement new features and improvements",
            "Optimize app performance and battery usage",
            "Collaborate with cross-functional teams",
            "Write automated tests",
            "Debug and resolve application issues"
        ],
        benefits: ["Health Insurance", "Hybrid Work", "Device Allowance", "Stock Options", "Gym Membership"]
    },
    {
        id: 18,
        title: "Cloud DevOps Lead",
        company: "CloudOps Pro",
        category: "DevOps",
        experience: "Lead/Principal",
        location: "Remote",
        salary: "$145k - $185k",
        description: "Lead DevOps initiatives and mentor team in cloud infrastructure management.",
        skills: ["AWS", "Kubernetes", "Terraform", "CI/CD", "Python", "Leadership"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "7+ years of DevOps experience with 2+ years in leadership",
            "Expert knowledge of cloud platforms (AWS, Azure, GCP)",
            "Strong experience with infrastructure as code",
            "Proven leadership and mentoring skills",
            "Deep understanding of DevOps best practices"
        ],
        responsibilities: [
            "Lead DevOps team and initiatives",
            "Define DevOps strategy and roadmap",
            "Architect cloud infrastructure solutions",
            "Mentor and develop team members",
            "Drive automation and efficiency improvements",
            "Collaborate with engineering leadership"
        ],
        benefits: ["Health Insurance", "Stock Options", "Remote Work", "Leadership Training", "Unlimited PTO"]
    },
    {
        id: 19,
        title: "Penetration Tester",
        company: "HackSafe Security",
        category: "Cybersecurity",
        experience: "Mid Level",
        location: "Remote",
        salary: "$100k - $135k",
        description: "Conduct ethical hacking and security assessments to identify vulnerabilities.",
        skills: ["Penetration Testing", "Kali Linux", "Metasploit", "Burp Suite", "Python", "Web Security"],
        qualifications: [
            "Bachelor's degree in Cybersecurity or related field",
            "3+ years of penetration testing experience",
            "Security certifications (OSCP, CEH, or GPEN)",
            "Strong knowledge of attack vectors and exploits",
            "Experience with penetration testing tools",
            "Understanding of web and network security"
        ],
        responsibilities: [
            "Conduct penetration tests on applications and networks",
            "Identify and exploit security vulnerabilities",
            "Write detailed security assessment reports",
            "Provide remediation recommendations",
            "Stay updated on latest security threats",
            "Collaborate with security teams"
        ],
        benefits: ["Health Insurance", "Remote Work", "Certification Budget", "Conference Attendance", "Bonus"]
    },
    {
        id: 20,
        title: "Full Stack JavaScript Developer",
        company: "JS Experts Inc.",
        category: "Software Development",
        experience: "Mid Level",
        location: "Remote",
        salary: "$100k - $130k",
        description: "Build modern web applications using JavaScript across the full stack.",
        skills: ["JavaScript", "React", "Node.js", "Express", "MongoDB", "TypeScript"],
        qualifications: [
            "Bachelor's degree in Computer Science or related field",
            "3+ years of JavaScript development experience",
            "Strong knowledge of React and Node.js",
            "Experience with both SQL and NoSQL databases",
            "Understanding of modern JavaScript (ES6+)",
            "Familiarity with TypeScript"
        ],
        responsibilities: [
            "Develop full-stack web applications",
            "Build RESTful APIs with Node.js",
            "Create responsive user interfaces with React",
            "Implement authentication and authorization",
            "Write clean, maintainable code",
            "Participate in agile development process"
        ],
        benefits: ["Health Insurance", "Remote Work", "401k", "Learning Budget", "Flexible Hours"]
    }
];

let filteredJobs = [...jobs];

function displayJobs(jobsToDisplay) {
    const jobListings = document.getElementById('jobListings');
    const jobCount = document.getElementById('jobCount');
    
    jobCount.textContent = `${jobsToDisplay.length} jobs found`;
    
    if (jobsToDisplay.length === 0) {
        jobListings.innerHTML = '<p style="color: white; text-align: center; grid-column: 1/-1;">No jobs found matching your criteria.</p>';
        return;
    }
    
    jobListings.innerHTML = jobsToDisplay.map(job => `
        <div class="job-card" onclick="showJobDetails(${job.id})">
            <div class="job-header">
                <div>
                    <h2 class="job-title">${job.title}</h2>
                    <p class="company">${job.company}</p>
                </div>
            </div>
            <div class="job-meta">
                <span class="badge badge-category">${job.category}</span>
                <span class="badge badge-experience">${job.experience}</span>
                <span class="badge badge-location">${job.location}</span>
                <span class="badge badge-salary">${job.salary}</span>
            </div>
            <p style="color: #666; margin-top: 0.5rem;">${job.description}</p>
            <div class="skills">
                ${job.skills.slice(0, 4).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                ${job.skills.length > 4 ? `<span class="skill-tag">+${job.skills.length - 4} more</span>` : ''}
            </div>
        </div>
    `).join('');
}

function showJobDetails(jobId) {
    const job = jobs.find(j => j.id === jobId);
    const modal = document.getElementById('jobModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <h2 class="modal-title">${job.title}</h2>
        <p style="color: #666; font-size: 1.1rem; margin-bottom: 1rem;">${job.company}</p>
        
        <div class="job-meta" style="margin-bottom: 1.5rem;">
            <span class="badge badge-category">${job.category}</span>
            <span class="badge badge-experience">${job.experience}</span>
            <span class="badge badge-location">${job.location}</span>
            <span class="badge badge-salary">${job.salary}</span>
        </div>
        
        <div class="modal-section">
            <h3>Job Description</h3>
            <p>${job.description}</p>
        </div>
        
        <div class="modal-section">
            <h3>Required Qualifications</h3>
            <ul>
                ${job.qualifications.map(q => `<li>${q}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h3>Key Responsibilities</h3>
            <ul>
                ${job.responsibilities.map(r => `<li>${r}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h3>Required Skills</h3>
            <div class="skills">
                ${job.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        </div>
        
        <div class="modal-section">
            <h3>Benefits</h3>
            <div class="skills">
                ${job.benefits.map(benefit => `<span class="skill-tag">${benefit}</span>`).join('')}
            </div>
        </div>
        
        <button class="apply-btn" onclick="applyJob('${job.title}')">Apply Now</button>
    `;
    
    modal.style.display = 'block';
}

function applyJob(jobTitle) {
    alert(`Application submitted for: ${jobTitle}\n\nThank you for your interest! We'll review your application and get back to you soon.`);
}

function filterJobs() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const experience = document.getElementById('experienceFilter').value;
    const location = document.getElementById('locationFilter').value;
    
    filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm) ||
                            job.company.toLowerCase().includes(searchTerm) ||
                            job.skills.some(skill => skill.toLowerCase().includes(searchTerm)) ||
                            job.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || job.category === category;
        const matchesExperience = !experience || job.experience === experience;
        const matchesLocation = !location || job.location === location;
        
        return matchesSearch && matchesCategory && matchesExperience && matchesLocation;
    });
    
    displayJobs(filteredJobs);
}

document.getElementById('searchInput').addEventListener('input', filterJobs);
document.getElementById('categoryFilter').addEventListener('change', filterJobs);
document.getElementById('experienceFilter').addEventListener('change', filterJobs);
document.getElementById('locationFilter').addEventListener('change', filterJobs);

document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('jobModal').style.display = 'none';
});

window.addEventListener('click', (e) => {
    const modal = document.getElementById('jobModal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

displayJobs(jobs);
