"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import type { Project } from "@/content/projects";
const number = (n: number) => String(n).padStart(2, "0");
export function ProjectGrid({
  projects,
  preview = false,
}: {
  projects: Project[];
  preview?: boolean;
}) {
  const [start, setStart] = useState(0);
  const [active, setActive] = useState<{ project: Project; index: number }>();
  const dialog = useRef<HTMLDialogElement>(null);
  const [mobile, setMobile] = useState(false);
  const screen = active?.project.screens[active.index];
  const portrait = mobile && !!screen?.mobile;
  const image = (portrait && screen?.mobile) || screen?.image;

  function openProject(project: Project, index = 0) {
    setActive({ project, index });
    setMobile(window.matchMedia("(max-width: 760px)").matches);
    dialog.current?.showModal();
  }
  function step(amount: number) {
    setStart((i) => (i + amount + projects.length) % projects.length);
  }
  function move(amount: number) {
    if (active)
      setActive({
        project: active.project,
        index:
          (active.index + amount + active.project.screens.length) % active.project.screens.length,
      });
  }
  const visible = preview
    ? [...projects.slice(start), ...projects.slice(0, start)].slice(0, 3)
    : projects;
  return (
    <>
      {preview && (
        <div className="showcase-head">
          <h2 className="eyebrow">Réalisations sélectionnées</h2>
          <div className="controls">
            <span aria-live="polite">
              {number(start + 1)} / {number(projects.length)}
            </span>
            <button aria-label="Projet précédent" onClick={() => step(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Projet suivant" onClick={() => step(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      )}
      <div className={preview ? "rail" : "portfolio"}>
        {visible.map((project, i) => (
          <article key={project.slug} id={project.slug}>
            <button
              type="button"
              className="shot"
              aria-label={"Agrandir — " + project.title}
              onClick={() => openProject(project)}
            >
              <Image
                src={project.screens[0].image}
                alt={project.screens[0].alt}
                width={project.demo ? 1440 : 1900}
                height={project.demo ? 900 : 990}
                loading={!preview && i === 0 ? "eager" : "lazy"}
                sizes={
                  preview
                    ? "(max-width: 760px) 88vw, (max-width: 900px) 46vw, 32vw"
                    : "(max-width: 800px) 92vw, 60vw"
                }
              />
              <span>
                <Maximize2 size={18} />
              </span>
            </button>
            <div className="project-copy">
              {!preview && (
                <p className="eyebrow">
                  {number(i + 1)} / {project.category}
                </p>
              )}
              {preview ? (
                <h3>
                  <Link href={"/realisations#" + project.slug}>
                    {project.title} <ArrowUpRight size={17} />
                  </Link>
                </h3>
              ) : (
                <h2>{project.title}</h2>
              )}
              {preview ? (
                <p>
                  {project.category}
                  {project.demo && " · Démonstration"}
                </p>
              ) : (
                <>
                  <p>{project.description}</p>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Visiter le site <ArrowUpRight size={17} />
                    </a>
                  )}
                  {project.credit && <small>{project.credit}</small>}
                  {project.demo ? (
                    <div className="demo-links">
                      <a
                        href={"/demos/" + project.slug + "/index.html"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        Essayer la démo <ArrowUpRight size={17} />
                      </a>
                      <button onClick={() => openProject(project)} className="text-link">
                        Voir les écrans <Maximize2 size={15} />
                      </button>
                    </div>
                  ) : (
                    <div className="thumbs">
                      {project.screens.map((screen, index) => (
                        <button
                          key={screen.image}
                          aria-label={"Ouvrir — " + screen.alt}
                          onClick={() => openProject(project, index)}
                        >
                          {project.screens.length > 1 ? (
                            <Image src={screen.image} alt="" width={100} height={52} />
                          ) : (
                            <>
                              Voir en grand <Maximize2 size={15} />
                            </>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </article>
        ))}
      </div>
      {preview && (
        <Link href="/realisations" className="text-link">
          Toutes les réalisations <ArrowUpRight size={18} />
        </Link>
      )}
      <dialog
        ref={dialog}
        className={active?.project.demo ? "demo-dialog" : undefined}
        onClose={() => setActive(undefined)}
        aria-label={active ? "Aperçu de " + active.project.title : "Aperçu du projet"}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        {active && screen && image && (
          <>
            <div className="light-head">
              <strong>{active.project.title}</strong>
              <div className="controls">
                {active.project.screens.length > 1 && (
                  <>
                    <span aria-live="polite">
                      {active.index + 1} / {active.project.screens.length}
                    </span>
                    <button aria-label="Capture précédente" onClick={() => move(-1)}>
                      <ArrowLeft />
                    </button>
                    <button aria-label="Capture suivante" onClick={() => move(1)}>
                      <ArrowRight />
                    </button>
                  </>
                )}
                <button aria-label="Fermer" onClick={() => dialog.current?.close()}>
                  <X />
                </button>
              </div>
            </div>
            <Image
              src={image}
              alt={screen.alt}
              width={portrait ? 780 : active.project.demo ? 1440 : 1900}
              height={portrait ? 1688 : active.project.demo ? 900 : 990}
              unoptimized
            />
            {screen.mobile && (
              <div className="capture-info">
                <span aria-live="polite">{screen.label}</span>
                <div role="group" aria-label="Format de la capture">
                  <button
                    type="button"
                    aria-label="Ordinateur"
                    title="Ordinateur"
                    aria-pressed={!portrait}
                    onClick={() => setMobile(false)}
                  >
                    <Monitor size={19} />
                  </button>
                  <button
                    type="button"
                    aria-label="Mobile"
                    title="Mobile"
                    aria-pressed={portrait}
                    onClick={() => setMobile(true)}
                  >
                    <Smartphone size={19} />
                  </button>
                </div>
              </div>
            )}
            <div className="capture-links">
              <a target="_blank" rel="noopener noreferrer" href={image}>
                Taille réelle ↗
              </a>
              {active.project.demo && (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={"/demos/" + active.project.slug + "/index.html"}
                >
                  Essayer la démo ↗
                </a>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
