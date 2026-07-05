"use client";

import React, { useState, useEffect } from 'react';
import "./projects.css"

interface IconProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string;
    color?: string;
}

interface ImageSliderProps {
    images: string[];
    altText: string;
}

// --- Inline SVGs ---
const Github = ({ size = 20, color = "currentColor", ...props }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.5-1.4 6.5-7.14a5.4 5.4 0 0 0-1.5-3.8 5.3 5.3 0 0 0-.15-3.7s-1.2-.38-3.9 1.4a13.38 13.38 0 0 0-7 0C6.2 2.5 5 2.88 5 2.88a5.3 5.3 0 0 0-.15 3.7 5.4 5.4 0 0 0-1.5 3.8c0 5.72 3.35 6.79 6.5 7.14a4.8 4.8 0 0 0-1 3.02V22" /><path d="M9 20c-5 1.5-5-2.5-7-3" /></svg>
);

const ExternalLink = ({ size = 20, color = "currentColor", ...props }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
);

const Users = ({ size = 20, color = "currentColor", ...props }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
);

const User = ({ size = 20, color = "currentColor", ...props }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
);

const Code = ({ size = 20, color = "currentColor", ...props }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
);

const ChevronLeft = ({ size = 24, color = "currentColor", ...props }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="15 18 9 12 15 6" /></svg>
);

const ChevronRight = ({ size = 24, color = "currentColor", ...props }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="9 18 15 12 9 6" /></svg>
);

const ImagePlaceholder = ({ size = 48, color = "currentColor", ...props }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
);

const ArrowLeftRight = ({ size = 20, color = "currentColor", ...props }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M8 3 4 7l4 4" /><path d="M4 7h16" /><path d="m16 21 4-4-4-4" /><path d="M20 17H4" /></svg>
);


// --- Reusable Image Slider Component ---
const ImageSlider = ({ images, altText }: ImageSliderProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!images || images.length === 0) {
        return <div className="slider-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ImagePlaceholder size={48} color="#d1d5db" /></div>;
    }

    const nextSlide = (e: React.MouseEvent) => {
        e.preventDefault();
        setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
    };

    const prevSlide = (e: React.MouseEvent) => {
        e.preventDefault();
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
    };

    return (
        <div className="slider-container">
            <div
                className="slider-track"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {images.map((src, idx) => (
                    <img key={idx} src={src} alt={`${altText} - Image ${idx + 1}`} className="slider-image" />
                ))}
            </div>

            {images.length > 1 && (
                <>
                    <button onClick={prevSlide} className="slider-btn left" aria-label="Previous image">
                        <ChevronLeft size={18} />
                    </button>
                    <button onClick={nextSlide} className="slider-btn right" aria-label="Next image">
                        <ChevronRight size={18} />
                    </button>
                    <div className="slider-dots">
                        {images.map((_, idx) => (
                            <div key={idx} className={`slider-dot ${idx === currentIndex ? 'active' : ''}`} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

// --- Main Projects Page ---
export default function ProjectsPage() {
    return (
        <>
            <main className="projects-page">
                <div className="projects-container">

                    <div className="section-header">
                        <h1 className="section-title">My Projects</h1>
                        <p className="section-subtitle">
                            A showcase of my software engineering journey, featuring full-stack applications, robust backend architectures, and real-world client deliverables.
                        </p>
                    </div>

                    {/* =========================================
              1. UNIVERSITY PROJECTS & INDUSTRIAL
          ========================================= */}
                    <div className="category-block">
                        <h2 className="category-title">Professional & Academic</h2>

                        {/* A. Group & Client Projects */}
                        <div className="sub-category">
                            <div className="sub-category-header">
                                <h3 className="sub-category-title"><Users size={22} color="#2563eb" /> External Client & Group Work</h3>
                                <div className="swipe-hint"><ArrowLeftRight size={16} /> Swipe to see more</div>
                            </div>

                            <div className="projects-scroll-wrapper">
                                <div className="projects-grid">

                                    {/* iLet4You CRM Card */}
                                    <div className="project-card">
                                        <ImageSlider
                                            images={[
                                                "/CRM_1.webp", "/CRM_2.webp", "/CRM_3.webp", "/CRM_4.webp", "/CRM_5.webp",
                                            ]}
                                            altText="CRM System Dashboard"
                                        />
                                        <div className="card-content">
                                            <div className="card-header">
                                                <div>
                                                    <h4 className="card-title">Commercial CRM Prototype</h4>
                                                    <span className="card-role">Project Lead & Developer • Client: iLet4You</span>
                                                </div>
                                            </div>
                                            <p className="card-description">
                                                Directed a 6-person Agile team to architect and deliver an end-to-end CRM. Managed the full software stack and lifecycle via Trello. Executed strict technical QA, code reviews, and bug fixes to ensure system stability and 100% compliance with UK GDPR data protection laws.
                                            </p>
                                            <div className="tech-stack">
                                                <span className="tech-tag">C#</span>
                                                <span className="tech-tag">SQLite</span>
                                                <span className="tech-tag">Agile/Trello</span>
                                                <span className="tech-tag">GDPR</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* NHS Wayfinding Card */}
                                    <div className="project-card">
                                        <ImageSlider
                                            images={[
                                                "/NHS_1.webp", "/NHS_2.webp",
                                            ]}
                                            altText="NHS Wayfinding App"
                                        />
                                        <div className="card-content">
                                            <div className="card-header">
                                                <div>
                                                    <h4 className="card-title">Hospital Route Viewer</h4>
                                                    <span className="card-role">Front-End Developer • Client: Sheffield NHS</span>
                                                </div>
                                            </div>
                                            <p className="card-description">
                                                Designed a front-end Wayfinding application using Vue.js to improve hospital navigation. Integrated external APIs and a CMS to generate dynamic routes and downloadable PDFs. Worked in a rapid prototyping Agile environment to ensure delivery matched hospital branding.
                                            </p>
                                            <div className="tech-stack">
                                                <span className="tech-tag">Vue.js</span>
                                                <span className="tech-tag">JavaScript</span>
                                                <span className="tech-tag">API Integration</span>
                                                <span className="tech-tag">CMS</span>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* B. Individual Projects */}
                        <div className="sub-category">
                            <div className="sub-category-header">
                                <h3 className="sub-category-title"><User size={22} color="#2563eb" /> Individual Academic Projects</h3>
                                <div className="swipe-hint"><ArrowLeftRight size={16} /> Swipe to see more</div>
                            </div>

                            <div className="projects-scroll-wrapper">
                                <div className="projects-grid">

                                    {/* Collision Predictive Model */}
                                    <div className="project-card">
                                        <ImageSlider
                                            images={[
                                                "/ML_1.webp", "/ML_2.webp", "/ML_3.webp", "/ML_4.webp"
                                            ]}
                                            altText="Machine Learning Dashboard"
                                        />
                                        <div className="card-content">
                                            <div className="card-header">
                                                <div>
                                                    <h4 className="card-title">Road Collision Predictive Model</h4>
                                                    <span className="card-role">Data Science & Machine Learning</span>
                                                </div>
                                            </div>
                                            <p className="card-description">
                                                Developed a complete ML workflow in Python to analyze and predict road collision data from the Dept. of Transportation. Implemented classification and regression models using extensive feature engineering, and utilized Matplotlib for performance evaluation.
                                            </p>
                                            <div className="tech-stack">
                                                <span className="tech-tag">Python</span>
                                                <span className="tech-tag">TensorFlow</span>
                                                <span className="tech-tag">Pandas</span>
                                                <span className="tech-tag">scikit-learn</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Hospital Management */}
                                    <div className="project-card">
                                        <ImageSlider
                                            images={[
                                                "/HMS_1.webp", "/HMS_2.webp", "/HMS_3.webp", "/HMS_4.webp", "/HMS_5.webp",
                                            ]}
                                            altText="Hospital Database Architecture"
                                        />
                                        <div className="card-content">
                                            <div className="card-header">
                                                <div>
                                                    <h4 className="card-title">Hospital Management System</h4>
                                                    <span className="card-role">Database & Architecture (Grade: 81%)</span>
                                                </div>
                                            </div>
                                            <p className="card-description">
                                                Architected a highly secure Hospital Management System utilizing C# and SQLite. Designed a complex Entity Relationship Diagram (ERD) and engineered secure role-based access controls to manage user permissions and prevent unauthorized data exploitation.
                                            </p>
                                            <div className="tech-stack">
                                                <span className="tech-tag">C#</span>
                                                <span className="tech-tag">SQLite</span>
                                                <span className="tech-tag">ERD</span>
                                                <span className="tech-tag">RBAC</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Football League Tracker */}
                                    <div className="project-card">
                                        <ImageSlider
                                            images={[
                                                "/FLMT_1.webp", "/FLMT_2.webp", "/FLMT_3.webp", "/FLMT_4.webp"
                                            ]}
                                            altText="Football League Match Tracker"
                                        />
                                        <div className="card-content">
                                            <div className="card-header">
                                                <div>
                                                    <h4 className="card-title">Football League Match Tracker</h4>
                                                    <span className="card-role">Backend & Systems Programming</span>
                                                </div>
                                            </div>
                                            <p className="card-description">
                                                Engineered a C# Windows Forms application focused on backend efficiency. Utilized HashSets and Lambda expressions to automate complex match-scheduling algorithms. Developed rigorous input validation and employed efficient file handling for secure data storage.
                                            </p>
                                            <div className="tech-stack">
                                                <span className="tech-tag">C# WinForms</span>
                                                <span className="tech-tag">Algorithms</span>
                                                <span className="tech-tag">File Handling</span>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>

                    {/* =========================================
              2. PERSONAL PROJECTS
          ========================================= */}
                    <div className="category-block" style={{ marginTop: '16px' }}>
                        <h2 className="category-title">Personal Projects</h2>
                        <div className="swipe-hint"><ArrowLeftRight size={16} /> Swipe to see more</div>
                        <div className="projects-scroll-wrapper">
                            <div className="projects-grid">

                                {/* QA Automator SaaS */}
                                <div className="project-card">
                                    <ImageSlider
                                        images={[
                                            "/QA_1.webp", "/QA_2.webp", "/QA_3.webp"
                                        ]}
                                        altText="QA Automator Code and Dashboard"
                                    />
                                    <div className="card-content">
                                        <div className="card-header">
                                            <div>
                                                <h4 className="card-title">QA Automator SaaS Platform</h4>
                                                <span className="card-role">Full-Stack Cloud Architecture</span>
                                            </div>
                                            <div className="card-links">
                                                <a href="https://qa-saas-three.vercel.app" className="card-link" aria-label="Live Demo"><ExternalLink size={20} /></a>
                                            </div>
                                        </div>
                                        <p className="card-description">
                                            Architected a Next.js/TypeScript testing platform utilizing Supabase for GitHub OAuth and DB management. Engineered a dynamic configurator for automated testing, deployed to Vercel, independently resolving dynamic routing and CI/CD constraints.
                                        </p>
                                        <div className="tech-stack">
                                            <span className="tech-tag">Next.js</span>
                                            <span className="tech-tag">TypeScript</span>
                                            <span className="tech-tag">Supabase</span>
                                            <span className="tech-tag">CI/CD</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </>
    );
}