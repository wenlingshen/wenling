
export interface ContactInfo {
  address: string;
  department: string;
  university: string;
  fullAddress: string;
  phone: string;
  email: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
}

export interface ProjectItem {
  id: string;
  citation: string;
}

export interface PublicationItem {
  id: string;
  type: 'Poster' | 'Symposium' | 'Journal';
  citation: string;
}

export interface CVData {
  name: string;
  title: string;
  contact: ContactInfo;
  education: EducationItem[];
  researchProjects: ProjectItem[];
  publications: PublicationItem[];
}

// --- Thesis Types ---

export interface ThesisFigure {
  id: string;
  title: string;
  caption: string;
  imageUrl?: string; // Base64 string or URL
  placeholderType: 'map' | 'chart' | 'plot'; // Fallback if no image
}

export interface ThesisSection {
  title: string;
  content: string; // Multiline text
}

export interface ThesisData {
  title: string;
  englishTitle: string;
  student: string;
  advisor: string;
  date: string;
  abstract: string;
  introduction: string;
  materials: string;
  results: string;
  discussion: string;
  conclusion: string;
  references: string;
  figures: ThesisFigure[];
}
