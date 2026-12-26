export interface ProjectFact {
  label: string;
  value: string;
}

export interface CaseStudySection {
  title: string;
  content: string;
  keyPoints?: string[];
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'Backend & APIs' | 'Mobile & Full-Stack' | 'Machine Learning';
  year: string;
  role: string;
  context: string;
  problemStatement: string;
  solutionOverview: string;
  facts: ProjectFact[];
  coverImage: string;
  coverAlt: string;
  stack: string[];
  githubUrl: string;
  sections: CaseStudySection[];
}
