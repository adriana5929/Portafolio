export type ProjectCategory = "Académico" | "Personal";

export interface ProjectMedia {
  type: "image" | "video";
  src: string;
  alt: string;
  caption?: string;
  captionsPath?: string;
}

export interface Project {
  slug: string;
  title: string;
  category?: ProjectCategory;
  featured: boolean;
  description?: string;
  problem?: string;
  solution?: string;
  contribution?: string;
  technologies: string[];
  architecture?: string;
  algorithms?: string;
  timeComplexity?: string;
  spaceComplexity?: string;
  challenges?: string;
  learnings?: string;
  repositoryUrl?: string;
  demoUrl?: string;
  media: ProjectMedia[];
  diagramNodes?: string[];
  diagramEdges?: string[];
  algorithmSteps?: string[];
  english?: Partial<Pick<Project, "title" | "description" | "problem" | "solution" | "contribution" | "architecture" | "algorithms" | "timeComplexity" | "spaceComplexity" | "challenges" | "learnings">>;
}