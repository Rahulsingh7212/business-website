// ===================================
// TEAM PAGE JAVASCRIPT
// ===================================

// Department Tabs Functionality
const departmentTabs = document.querySelectorAll('.department-tab');
const departmentContents = document.querySelectorAll('.department-content');

departmentTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const department = tab.getAttribute('data-department');
        
        // Remove active class from all tabs and contents
        departmentTabs.forEach(t => t.classList.remove('active'));
        departmentContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding content
        tab.classList.add('active');
        document.getElementById(department).classList.add('active');
    });
});

// Team Member Data
const teamData = {
    1: {
        name: "Sarah Johnson",
        role: "Chief Executive Officer",
        location: "San Francisco, CA",
        image: "https://i.pravatar.cc/400?img=12",
        bio: "Sarah is a visionary leader with over 15 years of experience in technology and business strategy. She founded NexaCore with a mission to transform how businesses leverage technology for growth and innovation.",
        skills: ["Strategic Planning", "Business Development", "Leadership", "Innovation", "Digital Transformation"],
        experience: [
            {
                title: "CEO",
                company: "NexaCore",
                period: "2014 - Present",
                description: "Leading the company's strategic vision and growth initiatives, scaling from 5 to 50+ employees."
            },
            {
                title: "VP of Technology",
                company: "TechGlobal Inc.",
                period: "2010 - 2014",
                description: "Managed technology divisions and drove digital transformation initiatives."
            }
        ],
        social: {
            linkedin: "#",
            twitter: "#",
            email: "sarah@nexacore.com"
        }
    },
    2: {
        name: "Michael Chen",
        role: "Chief Technology Officer",
        location: "Seattle, WA",
        image: "https://i.pravatar.cc/400?img=33",
        bio: "Michael is a technology enthusiast with deep expertise in AI, cloud computing, and scalable architecture. He leads our technical teams in delivering cutting-edge solutions.",
        skills: ["AI & Machine Learning", "Cloud Architecture", "System Design", "Python", "AWS", "Kubernetes"],
        experience: [
            {
                title: "CTO",
                company: "NexaCore",
                period: "2015 - Present",
                description: "Architecting scalable solutions and leading technical innovation across all projects."
            },
            {
                title: "Senior Solutions Architect",
                company: "CloudFirst",
                period: "2012 - 2015",
                description: "Designed and implemented cloud-based solutions for enterprise clients."
            }
        ],
        social: {
            linkedin: "#",
            twitter: "#",
            github: "#",
            email: "michael@nexacore.com"
        }
    },
    3: {
        name: "Emily Rodriguez",
        role: "Chief Operations Officer",
        location: "New York, NY",
        image: "https://i.pravatar.cc/400?img=5",
        bio: "Emily brings operational excellence and process optimization expertise to NexaCore. She ensures smooth project delivery and exceptional client experiences.",
        skills: ["Operations Management", "Process Optimization", "Project Management", "Client Relations", "Team Leadership"],
        experience: [
            {
                title: "COO",
                company: "NexaCore",
                period: "2016 - Present",
                description: "Streamlining operations and ensuring excellence in project delivery and client satisfaction."
            },
            {
                title: "Director of Operations",
                company: "Digital Solutions Group",
                period: "2013 - 2016",
                description: "Led operations teams and improved delivery efficiency by 40%."
            }
        ],
        social: {
            linkedin: "#",
            twitter: "#",
            email: "emily@nexacore.com"
        }
    },
    4: {
        name: "David Park",
        role: "Senior Full Stack Developer",
        location: "Austin, TX",
        image: "https://i.pravatar.cc/400?img=68",
        bio: "David is a passionate full-stack developer specializing in modern web technologies. He builds scalable applications that delight users.",
        skills: ["React", "Node.js", "TypeScript", "MongoDB", "AWS", "GraphQL"],
        experience: [
            {
                title: "Senior Full Stack Developer",
                company: "NexaCore",
                period: "2018 - Present",
                description: "Leading development of complex web applications and mentoring junior developers."
            }
        ],
        social: {
            linkedin: "#",
            github: "#",
            email: "david@nexacore.com"
        }
    },
    5: {
        name: "Jessica Lee",
        role: "Mobile App Developer",
        location: "Los Angeles, CA",
        image: "https://i.pravatar.cc/400?img=14",
        bio: "Jessica creates beautiful, performant mobile applications for iOS and Android platforms using modern cross-platform technologies.",
        skills: ["React Native", "Flutter", "iOS", "Android", "Firebase", "Mobile UI/UX"],
        experience: [
            {
                title: "Mobile App Developer",
                company: "NexaCore",
                period: "2019 - Present",
                description: "Developing cross-platform mobile applications for various clients."
            }
        ],
        social: {
            linkedin: "#",
            github: "#",
            email: "jessica@nexacore.com"
        }
    },
    // Add more team members as needed (6-17)
    6: {
        name: "Robert Taylor",
        role: "DevOps Engineer",
        location: "Boston, MA",
        image: "https://i.pravatar.cc/400?img=15",
        bio: "Robert specializes in cloud infrastructure, CI/CD pipelines, and ensuring high availability of our applications.",
        skills: ["Docker", "Kubernetes", "Jenkins", "AWS", "Terraform", "CI/CD"],
        experience: [
            {
                title: "DevOps Engineer",
                company: "NexaCore",
                period: "2020 - Present",
                description: "Building and maintaining scalable cloud infrastructure."
            }
        ],
        social: {
            linkedin: "#",
            github: "#",
            email: "robert@nexacore.com"
        }
    },
    8: {
        name: "Alex Turner",
        role: "Lead UI/UX Designer",
        location: "Portland, OR",
        image: "https://i.pravatar.cc/400?img=27",
        bio: "Alex is passionate about creating intuitive, beautiful user experiences that drive engagement and satisfaction.",
        skills: ["Figma", "Adobe XD", "Sketch", "User Research", "Prototyping", "Design Systems"],
        experience: [
            {
                title: "Lead UI/UX Designer",
                company: "NexaCore",
                period: "2017 - Present",
                description: "Leading design efforts for major client projects and establishing design standards."
            }
        ],
        social: {
            linkedin: "#",
            dribbble: "#",
            email: "alex@nexacore.com"
        }
    }
    // You can add more team members following the same pattern
};

// Open Team Modal
function openTeamModal(id) {
    const modal = document.getElementById('teamModal');
    const modalBody = document.getElementById('teamModalBody');
    const data = teamData[id];
    
    if (!data) {
        console.warn(`No data found for team member ID: ${id}`);
        return;
    }
    
    // Generate social links HTML
    const socialLinksHTML = Object.entries(data.social).map(([platform, url]) => {
        const iconMap = {
            linkedin: 'fab fa-linkedin',
            twitter: 'fab fa-twitter',
            github: 'fab fa-github',
            email: 'fas fa-envelope',
            dribbble: 'fab fa-dribbble',
            behance: 'fab fa-behance'
        };
        return `<a href="${url}"><i class="${iconMap[platform] || 'fas fa-link'}"></i></a>`;
    }).join('');
    
    // Generate modal content
    modalBody.innerHTML = `
        <div class="modal-profile-header">
            <div class="modal-profile-image">
                <img src="${data.image}" alt="${data.name}">
            </div>
            <div class="modal-profile-info">
                <h2>${data.name}</h2>
                <p class="modal-profile-role">${data.role}</p>
                <p class="modal-profile-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${data.location}
                </p>
                <div class="modal-profile-social">
                    ${socialLinksHTML}
                </div>
            </div>
        </div>
        
        <div class="modal-section">
            <h3>About</h3>
            <p>${data.bio}</p>
        </div>
        
        <div class="modal-section">
            <h3>Skills & Expertise</h3>
            <div class="modal-skills-list">
                ${data.skills.map(skill => `<span class="modal-skill-tag">${skill}</span>`).join('')}
            </div>
        </div>
        
        <div class="modal-section">
            <h3>Experience</h3>
            ${data.experience.map(exp => `
                <div class="modal-experience-item">
                    <h4>${exp.title}</h4>
                    <p class="modal-experience-meta">${exp.company} • ${exp.period}</p>
                    <p class="modal-experience-description">${exp.description}</p>
                </div>
            `).join('')}
        </div>
        
        <a href="mailto:${data.social.email}" class="btn btn-primary btn-lg modal-contact-btn">
            <i class="fas fa-envelope"></i>
            Contact ${data.name.split(' ')[0]}
        </a>
    `;
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Team Modal
function closeTeamModal() {
    const modal = document.getElementById('teamModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeTeamModal();
    }
});