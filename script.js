Chat prompt

Model response

Got it! Here's a basic, responsive portfolio template using HTML, CSS, and a touch of JavaScript for a smooth scroll effect. This structure will give Gowtham a great starting point for his online portfolio.

index.html

code

Html

<!DOCTYPE html>

<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Gowtham S - Aspiring Web Developer</title>

    <link rel="stylesheet" href="style.css">

    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">

</head>

<body>

    <header>

        <div class="container">

            <nav>

                <div class="logo">Gowtham S</div>

                <ul>

                    <li><a href="#home">Home</a></li>

                    <li><a href="#about">About</a></li>

                    <li><a href="#education">Education</a></li>

                    <li><a href="#skills">Skills</a></li>

                    <li><a href="#projects">Projects</a></li>

                    <li><a href="#experience">Experience</a></li>

                    <li><a href="#contact">Contact</a></li>

                </ul>

            </nav>

        </div>

    </header>

    <section id="home" class="hero">

        <div class="container">

            <div class="hero-content">

                <h1>Hello! I’m Gowtham S</h1>

                <p>An aspiring web developer and computer science student passionate about building creative and user-friendly applications.</p>

                <a href="#projects" class="btn">View My Work</a>

            </div>

             

        </div>

    </section>

    <section id="about" class="about-section section-padding">

        <div class="container">

            <h2>About Me</h2>

            <p>I am a dedicated and motivated student with a strong interest in technology, design, and problem-solving. My goal is to become a full-stack developer and contribute to creating innovative software solutions.</p>

        </div>

    </section>

    <section id="education" class="education-section section-padding">

        <div class="container">

            <h2>Education</h2>

            <div class="education-item">

                <h3>B.Sc. Computer Science – XYZ College</h3>

                <p>2022 – Present</p>

            </div>

            <div class="education-item">

                <h3>Higher Secondary (HSC) – ABC School</h3>

                <p>2022</p>

            </div>

            <div class="education-item">

                <h3>SSLC – ABC School</h3>

                <p>2020</p>

            </div>

        </div>

    </section>

    <section id="skills" class="skills-section section-padding">

        <div class="container">

            <h2>Skills</h2>

            <div class="skills-grid">

                <div class="skill-category">

                    <h3>Programming</h3>

                    <ul>

                        <li>C</li>

                        <li>C++</li>

                        <li>Java</li>

                        <li>Python</li>

                    </ul>

                </div>

                <div class="skill-category">

                    <h3>Web Development</h3>

                    <ul>

                        <li>HTML</li>

                        <li>CSS</li>

                        <li>JavaScript</li>

                        <li>React</li>

                    </ul>

                </div>

                <div class="skill-category">

                    <h3>Database</h3>

                    <ul>

                        <li>MySQL</li>

                        <li>MongoDB</li>

                    </ul>

                </div>

                <div class="skill-category">

                    <h3>Tools</h3>

                    <ul>

                        <li>GitHub</li>

                        <li>VS Code</li>

                        <li>Figma</li>

                    </ul>

                </div>

                <div class="skill-category">

                    <h3>Soft Skills</h3>

                    <ul>

                        <li>Teamwork</li>

                        <li>Communication</li>

                        <li>Problem Solving</li>

                    </ul>

                </div>

            </div>

        </div>

    </section>

    <section id="projects" class="projects-section section-padding">

        <div class="container">

            <h2>Projects</h2>

            <div class="project-item">

                <h3>Personal Portfolio Website</h3>

                <p>Designed and developed my own responsive portfolio website using HTML, CSS, and JavaScript.</p>

                <a href="#" target="_blank" class="project-link">View Project <i class="fas fa-external-link-alt"></i></a>

            </div>

            <div class="project-item">

                <h3>Library Management System</h3>

                <p>A desktop application built in Java with MySQL database for managing books and student records.</p>

                <a href="#" target="_blank" class="project-link">View Project <i class="fas fa-external-link-alt"></i></a>

            </div>

            <div class="project-item">

                <h3>Weather App</h3>

                <p>Web app fetching live weather data using APIs.</p>

                <a href="#" target="_blank" class="project-link">View Project <i class="fas fa-external-link-alt"></i></a>

            </div>

        </div>

    </section>

    <section id="achievements" class="achievements-section section-padding">

        <div class="container">

            <h2>Achievements & Certifications</h2>

            <ul>

                <li>Certified in “Web Development Bootcamp” – Udemy</li>

                <li>Winner of Inter-College Coding Competition (2023)</li>

                <li>Completed “Python for Everybody” – Coursera</li>

            </ul>

        </div>

    </section>

    <section id="experience" class="experience-section section-padding">

        <div class="container">

            <h2>Experience / Internships</h2>

            <div class="experience-item">

                <h3>Web Development Intern – TechSoft Pvt Ltd</h3>

                <p>June–Aug 2024</p>

                <ul>

                    <li>Assisted in front-end development of client projects.</li>

                    <li>Collaborated with design and backend teams.</li>

                </ul>

            </div>

        </div>

    </section>

    <section id="hobbies" class="hobbies-section section-padding">

        <div class="container">

            <h2>Hobbies & Interests</h2>

            <ul class="hobbies-list">

                <li><i class="fas fa-baseball-ball"></i> Playing cricket</li>

                <li><i class="fas fa-laptop-code"></i> Exploring new technologies</li>

                <li><i class="fas fa-book-open"></i> Reading tech blogs</li>

                <li><i class="fas fa-camera-retro"></i> Photography</li>

            </ul>

        </div>

    </section>

    <section id="contact" class="contact-section section-padding">

        <div class="container">

            <h2>Contact</h2>

            <p>Feel free to reach out to me!</p>

            <div class="contact-info">

                <p><i class="fas fa-envelope"></i> Email: <a href="mailto:gowtham@example.com">gowtham@example.com</a></p>

                <p><i class="fab fa-linkedin"></i> LinkedIn: <a href="https://linkedin.com/in/gowtham" target="_blank">linkedin.com/in/gowtham</a></p>

                <p><i class="fab fa-github"></i> GitHub: <a href="https://github.com/gowtham" target="_blank">github.com/gowtham</a></p>

            </div>

        </div>

    </section>

    <footer>

        <div class="container">

            <p>&copy; 2024 Gowtham S. All rights reserved.</p>

        </div>

    </footer>

    <script src="script.js"></script>

</body>

</html>

style.css

code

Css

/* General Styling */

:root {

    --primary-color: #3498db;

    --secondary-color: #2c3e50;

    --accent-color: #e74c3c;

    --text-color: #333;

    --light-bg: #f4f7f6;

    --dark-bg: #ecf0f1;

    --white: #ffffff;

    --shadow: 0 4px 8px rgba(0, 0, 0, 0.1);

}

* {

    margin: 0;

    padding: 0;

    box-sizing: border-box;

}

body {

    font-family: 'Arial', sans-serif;

    line-height: 1.6;

    color: var(--text-color);

    background-color: var(--light-bg);

}

.container {

    max-width: 1100px;

    margin: 0 auto;

    padding: 0 20px;

}

a {

    color: var(--primary-color);

    text-decoration: none;

    transition: color 0.3s ease;

}

a:hover {

    color: var(--accent-color);

}

ul {

    list-style: none;

}

h1, h2, h3 {

    color: var(--secondary-color);

    margin-bottom: 15px;

}

h2 {

    text-align: center;

    margin-bottom: 40px;

    font-size: 2.5em;

    position: relative;

}

h2::after {

    content: '';

    position: absolute;

    left: 50%;

    bottom: -10px;

    transform: translateX(-50%);

    width: 60px;

    height: 3px;

    background-color: var(--primary-color);

}

.section-padding {

    padding: 80px 0;

}

/* Header & Navigation */

header {

    background-color: var(--secondary-color);

    color: var(--white);

    padding: 15px 0;

    position: fixed;

    width: 100%;

    top: 0;

    z-index: 1000;

    box-shadow: var(--shadow);

}

header .container {

    display: flex;

    justify-content: space-between;

    align-items: center;

}

.logo {

    font-size: 1.8em;

    font-weight: bold;

    color: var(--white);

}

nav ul {

    display: flex;

}

nav ul li {

    margin-left: 25px;

}

nav ul li a {

    color: var(--white);

    font-weight: bold;

    font-size: 1.1em;

    transition: color 0.3s ease;

}

nav ul li a:hover {

    color: var(--primary-color);

}

/* Hero Section */

.hero {

    background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://via.placeholder.com/1500x800/2c3e50/ffffff?text=Background+Image') no-repeat center center/cover;

    color: var(--white);

    text-align: center;

    padding: 150px 0;

    display: flex;

    align-items: center;

    justify-content: center;

    min-height: 100vh; /* Make hero full viewport height */

    margin-top: -65px; /* Adjust for fixed header height */

}

.hero-content {

    max-width: 800px;

    margin: 0 auto;

}

.hero h1 {

    font-size: 3.5em;

    margin-bottom: 20px;

    color: var(--white);

}

.hero p {

    font-size: 1.3em;

    margin-bottom: 30px;

    color: var(--white);

}

.btn {

    display: inline-block;

    background-color: var(--primary-color);

    color: var(--white);

    padding: 12px 25px;

    border-radius: 5px;

    font-weight: bold;

    transition: background-color 0.3s ease;

}

.btn:hover {

    background-color: var(--accent-color);

}

/* About Section */

.about-section {

    background-color: var(--dark-bg);

    text-align: center;

}

.about-section p {

    font-size: 1.1em;

    max-width: 800px;

    margin: 0 auto;

}

/* Education Section */

.education-item {

    background-color: var(--white);

    padding: 25px;

    margin-bottom: 20px;

    border-radius: 8px;

    box-shadow: var(--shadow);

    transition: transform 0.3s ease;

}

.education-item:hover {

    transform: translateY(-5px);

}

.education-item h3 {

    color: var(--primary-color);

    margin-bottom: 5px;

}

.education-item p {

    font-style: italic;

    color: #666;

}

/* Skills Section */

.skills-section {

    background-color: var(--light-bg);

}

.skills-grid {

    display: grid;

    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));

    gap: 30px;

}

.skill-category {

    background-color: var(--white);

    padding: 25px;

    border-radius: 8px;

    box-shadow: var(--shadow);

    text-align: center;

    transition: transform 0.3s ease;

}

.skill-category:hover {

    transform: translateY(-5px);

}

.skill-category h3 {

    color: var(--secondary-color);

    margin-bottom: 15px;

}

.skill-category ul {

    display: flex;

    flex-direction: column;

    gap: 8px;

}

.skill-category li {

    background-color: var(--dark-bg);

    padding: 8px 15px;

    border-radius: 5px;

    color: var(--secondary-color);

    font-weight: bold;

}

/* Projects Section */

.projects-section {

    background-color: var(--dark-bg);

}

.project-item {

    background-color: var(--white);

    padding: 25px;

    margin-bottom: 25px;

    border-radius: 8px;

    box-shadow: var(--shadow);

    transition: transform 0.3s ease;

}

.project-item:hover {

    transform: translateY(-5px);

}

.project-item h3 {

    color: var(--primary-color);

    margin-bottom: 10px;

}

.project-item p {

    margin-bottom: 15px;

}

.project-link {

    display: inline-block;

    font-weight: bold;

}

.project-link i {

    margin-left: 5px;

    font-size: 0.9em;

}

/* Achievements & Certifications */

.achievements-section {

    background-color: var(--light-bg);

}

.achievements-section ul {

    max-width: 800px;

    margin: 0 auto;

    padding-left: 20px;

    list-style: disc;

}

.achievements-section li {

    margin-bottom: 10px;

    font-size: 1.1em;

}

/* Experience Section */

.experience-section {

    background-color: var(--dark-bg);

}

.experience-item {

    background-color: var(--white);

    padding: 25px;

    margin-bottom: 20px;

    border-radius: 8px;

    box-shadow: var(--shadow);

    transition: transform 0.3s ease;

}

.experience-item:hover {

    transform: translateY(-5px);

}

.experience-item h3 {

    color: var(--primary-color);

    margin-bottom: 5px;

}

.experience-item p {

    font-style: italic;

    color: #666;

    margin-bottom: 10px;

}

.experience-item ul {

    padding-left: 20px;

    list-style: disc;

}

.experience-item li {

    margin-bottom: 5px;

}

/* Hobbies & Interests */

.hobbies-section {

    background-color: var(--light-bg);

    text-align: center;

}

.hobbies-list {

    display: flex;

    flex-wrap: wrap;

    justify-content: center;

    gap: 20px;

    max-width: 900px;

    margin: 0 auto;

}

.hobbies-list li {

    background-color: var(--white);

    padding: 15px 25px;

    border-radius: 25px;

    box-shadow: var(--shadow);

    font-weight: bold;

    color: var(--secondary-color);

    display: flex;

    align-items: center;

    gap: 10px;

    transition: background-color 0.3s ease, transform 0.3s ease;

}

.hobbies-list li:hover {

    background-color: var(--primary-color);

    color: var(--white);

    transform: translateY(-5px);

}

.hobbies-list li i {

    font-size: 1.2em;

    color: var(--primary-color);

}

.hobbies-list li:hover i {

    color: var(--white);

}

/* Contact Section */

.contact-section {

    background-color: var(--secondary-color);

    color: var(--white);

    text-align: center;

    padding-bottom: 40px; /* Adjust padding for contact specific */

}

.contact-section h2 {

    color: var(--white);

}

.contact-section h2::after {

    background-color: var(--primary-color);

}

.contact-section p {

    font-size: 1.1em;

    margin-bottom: 30px;

}

.contact-info p {

    margin-bottom: 15px;

    font-size: 1.2em;

    display: flex;

    align-items: center;

    justify-content: center;

    gap: 10px;

}

.contact-info p a {

    color: var(--primary-color);

    font-weight: bold;

}

.contact-info p a:hover {

    color: var(--white);

}

.contact-info i {

    font-size: 1.4em;

    color: var(--primary-color);

}

/* Footer */

footer {

    background-color: #222;

    color: var(--white);

    text-align: center;

    padding: 25px 0;

    font-size: 0.9em;

}

/* Responsive Design */

@media (max-width: 768px) {

    nav ul {

        display: none; /* Hide navigation for smaller screens, could add a hamburger menu */

    }

    header .container {

        flex-direction: column;

    }

    .logo {

        margin-bottom: 15px;

    }

    .hero {

        padding: 120px 0 80px 0;

    }

    .hero h1 {

        font-size: 2.5em;

    }

    .hero p {

        font-size: 1em;

    }

    h2 {

        font-size: 2em;

    }

    .section-padding {

        padding: 60px 0;

    }

    .skills-grid {

        grid-template-columns: 1fr;

    }

    .hobbies-list {

        flex-direction: column;

        align-items: center;

    }

}

script.js

code

JavaScript

document.addEventListener('DOMContentLoaded', function() {

    // Smooth scrolling for navigation links

    document.querySelectorAll('nav a').forEach(anchor => {

        anchor.addEventListener('click', function (e) {

            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({

                behavior: 'smooth'

            });

        });

    });

    // Optional: Add an active class to navigation items based on scroll position

    const sections = document.querySelectorAll('section');

    const navLi = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', () => {

        let current = '';

        sections.forEach(section => {

            const sectionTop = section.offsetTop;

            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop - sectionHeight / 3) { // Adjusted offset

                current = section.getAttribute('id');

            }

        });

        navLi.forEach(li => {

            li.classList.remove('active');

            if (li.getAttribute('href').includes(current)) {

                li.classList.add('active');

            }

        });

    });

});