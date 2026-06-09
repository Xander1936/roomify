import type { Route } from "./+types/home";
import Navbar from "../../components/Navbar";
import {ArrowRight, ArrowUpRight, Clock, Layers} from "lucide-react";
import Button from "../../components/ui/Button";
import Upload from "../../components/Upload";
import {useNavigate} from "react-router";
import {useEffect, useRef, useState} from "react";
import {createProject, getProjects} from "../../lib/puter.action";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

interface DesignItem {
    id: string;
    name: string;
    sourceImage: string;
    renderedImage?: string;
    timestamp: number;
}

export default function Home() {
    const navigate = useNavigate();
    const [projects, setProjects] = useState<DesignItem[]>([]);
    const isCreatingProjectRef = useRef(false);

    const handleUploadComplete = async (base64Image: string) => {
        try {
            if(isCreatingProjectRef.current) return false;
            isCreatingProjectRef.current = true;
            const newId = Date.now().toString();
            const name = `Residence ${newId}`;

            const newItem = {
                id: newId, name, sourceImage: base64Image,
                renderedImage: undefined,
                timestamp: Date.now()
            }

            const saved = await createProject({ item: newItem, visibility: 'private' });

            if(!saved) {
                console.error("Failed to create project");
                return false;
            }

            setProjects((prev) => [saved, ...prev]);

            navigate(`/visualizer/${newId}`, {
                state: {
                    initialImage: saved.sourceImage,
                    initialRendered: saved.renderedImage || null,
                    name
                }
            });

            return true;
        } finally {
            isCreatingProjectRef.current = false;
        }
    }

    useEffect(() => {
        const fetchProjects = async () => {
            const items = await getProjects();

            setProjects(items)
        }

        fetchProjects();
    }, []);


    return (
      <div className="home">
        <Navbar />
        <section className="hero">
            <div className="announce">
                <div className="dot">
                    <div className="pulse"></div>
                </div>

                <p>Introducing Roomify 2.0</p>
            </div>

            <h1>Build beautiful spaces at the speed of though with Roomify</h1>

            <p className="subtitle">
                Roomify is an AI-first design environment that helps you visualize, render, and ship architectural projects faster than ever.
            </p>

            <div className="actions">
                <a href="#upload" className="cta">
                    Start Building <ArrowRight className="icon" />
                </a>

                <Button variant="outline" size="lg" className="demo">
                    Watch Demo
                </Button>
            </div>

            <div id="upload" className="upload-shell">
                <div className="grid-overlay" />

                <div className="upload-card">
                    <div className="upload-head">
                        <div className="upload-icon">
                            <Layers className="icon" />
                        </div>

                        <h3>Upload your floor plan</h3>
                        <p>Supports JPG, PNG, and WEBP formats up to 50MB</p>
                    </div>

                    <Upload onComplete={handleUploadComplete}/>
                </div>
            </div>
        </section>

          <section className="projects">
              <div className="section-inner">
                  <div className="section-head">
                      <div className="copy">
                          <h2>Projects</h2>
                          <p>Your latest work and shared community projects, all in one place.</p>
                      </div>
                  </div>

                  <div className="projects-grid">
                      {projects.length > 0 ? projects.map((project) => (
                          <div key={project.id} className="project-card group" onClick={() => navigate(`/visualizer/${project.id}`)}>
                              <div className="preview">
                                  <img
                                      src={project.renderedImage || project.sourceImage}
                                      alt={project.name}
                                  />
                                  <div className="badge">
                                      <span>{project.renderedImage ? 'Rendered' : 'Draft'}</span>
                                  </div>
                              </div>

                              <div className="card-body">
                                  <div className="card-info">
                                      <h3>{project.name}</h3>
                                      <div className="meta">
                                          <Clock size={12} />
                                          <span>{new Date(project.timestamp).toLocaleDateString()}</span>
                                          <span>By Xander inspired by JS Mastery</span>
                                      </div>
                                  </div>
                                  <div className="arrow">
                                      <ArrowUpRight size={18} />
                                  </div>
                              </div>
                          </div>
                      )) : (
                          <div className="project-card">
                              <div className="preview">
                                  <img
                                      src="https://roomify-mlhuk267-dfwu1i.puter.site/projects/1770803585402/rendered.png"
                                      alt="Project Manhattan"
                                  />
                                  <div className="badge">
                                      <span>Community</span>
                                  </div>
                              </div>

                              <div className="card-body">
                                  <div className="card-info">
                                      <h3>Project Manhattan</h3>
                                      <div className="meta">
                                          <Clock size={12} />
                                          <span>{new Date('03.06.2026').toLocaleDateString()}</span>
                                          <span>By Xander and inspired by JS Mastery</span>
                                      </div>
                                  </div>
                                  <div className="arrow">
                                      <ArrowUpRight size={18} />
                                  </div>
                              </div>
                          </div>
                      )}
                  </div>
              </div>
          </section>

                  {/*<section className="projects">*/}
          {/*    <div className="section-inner">*/}
          {/*        <div className="section-head">*/}
          {/*            <div className="copy">*/}
          {/*                <h2>Projects</h2>*/}
          {/*                <p>Your latest work and shared community projects, all in one place.</p>*/}
          {/*            </div>*/}
          {/*        </div>*/}

          {/*        <div className="projects-grid">*/}
          {/*            <div className="preview">*/}
          {/*                <img*/}
          {/*                    src="https://roomify-mlhuk267-dfwu1i.puter.site/projects/1770803585402/rendered.png"*/}
          {/*                    alt="Project"*/}
          {/*                />*/}
          {/*                <div className="badge">*/}
          {/*                    <span>Community</span>*/}
          {/*                </div>*/}
          {/*            </div>*/}

          {/*            <div className="card-body">*/}
          {/*                    <h3>Project Manhattan</h3>*/}
          {/*                    <div className="meta">*/}
          {/*                        <Clock size={12} />*/}
          {/*                        <span>{new Date('03.06.2026').toLocaleDateString()}</span>*/}
          {/*                        <span> By Xander and inspired by JS Mastery</span>*/}
          {/*                    </div>*/}

          {/*                <div className="arrow">*/}
          {/*                    <ArrowRight size={18} />*/}
          {/*                </div>*/}
          {/*            </div>*/}
          {/*        </div>*/}
          {/*    </div>*/}
          {/*</section>*/}
      </div>
  );
}
