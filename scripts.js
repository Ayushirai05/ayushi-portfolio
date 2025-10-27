document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll for internal links (e.g., View Projects button)
    document.querySelectorAll('.scroll-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- 2. Project Modal Logic ---
    const modal = document.getElementById('project-modal');
    const closeBtn = document.querySelector('.close-btn');
    const modalBody = document.getElementById('modal-body');

    // Project Data Structure (to dynamically load content)
    const projectsData = {
        chaloexplore: {
            title: "Chalo Explore",
            description: "A comprehensive full-stack travel planning platform built with Python's Flask framework. Features include user authentication, dynamic trip filtering based on preferences (budget, time, type), integrated hotel and activity listings, and a custom algorithm for predictive cost estimation.",
            tech: `<span class="tag tag-flask">Flask</span><span class="tag tag-mysql">MySQL</span><span class="tag tag-js">JavaScript</span>`,
            screenshots: [
                'assets/images/chaloexplore/screenshot1.jpg',
                'assets/images/chaloexplore/screenshot2.jpg',
                'assets/images/chaloexplore/screenshot3.jpg'
            ]
        },
        bioorbit: {
            title: "BioOrbit",
            description: "An AI-powered dashboard interface developed for NASA Space Bioscience data analysis. Built using React for a fast, component-based front-end and a Flask backend for handling data science models. Tailwind CSS ensures a modern, utility-first design and full responsiveness.",
            tech: `<span class="tag tag-react">React.js</span><span class="tag tag-flask">Flask</span><span class="tag tag-tailwind">Tailwind CSS</span>`,
            screenshots: [
                'assets/images/bioorbit/screenshot1.jpg',
                'assets/images/bioorbit/screenshot2.jpg'
            ]
        },
        bharatshield: {
            title: "BharatShield",
            description: "A high-impact project developed for the CyberShield Hackathon. This detector uses advanced technologies like Optical Character Recognition (OCR) and Natural Language Processing (NLP) combined with a robust React/Node.js stack to identify and flag anti-India propaganda campaigns online.",
            tech: `<span class="tag tag-react">React.js</span><span class="tag tag-node">Node.js</span><span class="tag tag-ai">OCR/NLP</span>`,
            screenshots: [
                'assets/images/bharatshield/screenshot1.jpg',
                'assets/images/bharatshield/screenshot2.jpg'
            ]
        },
        pglife: {
            title: "PG Life",
            description: "A clean, modern, and fully responsive front-end web portal designed for student accommodation. The project focused heavily on UI/UX best practices, using pure HTML, CSS, and vanilla JavaScript to deliver a highly accessible and smooth user experience for property search and viewing.",
            tech: `<span class="tag tag-html">HTML</span><span class="tag tag-css">CSS</span><span class="tag tag-js">JavaScript</span>`,
            screenshots: [
                'assets/images/pglife/screenshot1.jpg',
                'assets/images/pglife/screenshot2.jpg'
            ]
        },
        codekaro: {
            title: "Codekaro Assignments",
            description: "A portfolio subset showcasing responsive, pixel-perfect web components, including a detailed clone of the Airbnb landing page interface. This project emphasized proficiency in modern CSS layout techniques (Flexbox & Grid) and a strong foundation in design using Figma/Canva.",
            tech: `<span class="tag tag-html">HTML</span><span class="tag tag-css">CSS</span><span class="tag tag-design">Figma/Canva</span>`,
            screenshots: [
                'assets/images/codekaro/screenshot1.jpg',
                'assets/images/codekaro/screenshot2.jpg'
            ]
        }
    };

    document.querySelectorAll('.view-project-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const projectId = e.target.getAttribute('data-project');
            const project = projectsData[projectId];

            if (project) {
                // Construct screenshot HTML
                let screenshotsHTML = '<div class="screenshot-grid">';
                project.screenshots.forEach(src => {
                    // Placeholder for images - replace with actual paths
                    screenshotsHTML += `<img src="${src}" alt="${project.title} Screenshot" onerror="this.onerror=null;this.src='https://via.placeholder.com/350x200?text=Screenshot+Placeholder';">`; 
                });
                screenshotsHTML += '</div>';

                // Inject content into modal
                modalBody.innerHTML = `
                    <h3>${project.title}</h3>
                    <div class="tech-tags">${project.tech}</div>
                    <p>${project.description}</p>
                    ${screenshotsHTML}
                `;

                modal.style.display = "block";
                document.body.style.overflow = "hidden"; // Prevent background scroll
            }
        });
    });

    // Close modal when X is clicked
    closeBtn.addEventListener('click', () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    });

    // Close modal when clicking outside of it
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });
});