
import React, { useState, useEffect } from 'react';
import { initialData } from '../data';
import { CVData, EducationItem, ProjectItem, PublicationItem } from '../types';
import { EditableText, SectionWrapper, ListManager, DeleteButton } from './Editable';
import { 
  BookOpen, 
  GraduationCap, 
  Leaf, 
  MapPin, 
  Mail, 
  Phone, 
  Save, 
  Edit3, 
  School,
  RotateCcw,
  Copy
} from 'lucide-react';

const CVPage: React.FC = () => {
  // Load from LocalStorage if available, otherwise use default data
  const [data, setData] = useState<CVData>(() => {
    try {
      const saved = localStorage.getItem('cv_data');
      return saved ? JSON.parse(saved) : initialData;
    } catch (e) {
      console.error("Failed to load CV data", e);
      return initialData;
    }
  });
  
  const [isEditing, setIsEditing] = useState(false);

  // --- Helpers for updating state ---

  const updateContact = (field: keyof typeof data.contact, value: string) => {
    setData(prev => ({
      ...prev,
      contact: { ...prev.contact, [field]: value }
    }));
  };

  const updateEducation = (id: string, field: keyof EducationItem, value: string) => {
    setData(prev => ({
      ...prev,
      education: prev.education.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const addEducation = () => {
    const newItem: EducationItem = {
      id: Date.now().toString(),
      period: "YYYY-YYYY",
      degree: "New Degree",
      institution: "Institution Name",
      location: "Location"
    };
    setData(prev => ({ ...prev, education: [newItem, ...prev.education] }));
  };

  const removeEducation = (id: string) => {
    if (window.confirm("Are you sure you want to remove this education entry?")) {
      setData(prev => ({ ...prev, education: prev.education.filter(item => item.id !== id) }));
    }
  };

  const updateProject = (id: string, value: string) => {
    setData(prev => ({
      ...prev,
      researchProjects: prev.researchProjects.map(item => item.id === id ? { ...item, citation: value } : item)
    }));
  };

  const addProject = () => {
    const newItem: ProjectItem = {
      id: Date.now().toString(),
      citation: "New research project description..."
    };
    setData(prev => ({ ...prev, researchProjects: [newItem, ...prev.researchProjects] }));
  };

  const removeProject = (id: string) => {
    if(window.confirm("Delete this project?")) {
      setData(prev => ({ ...prev, researchProjects: prev.researchProjects.filter(item => item.id !== id) }));
    }
  };

  const updatePublication = (id: string, field: keyof PublicationItem, value: string) => {
    setData(prev => ({
      ...prev,
      publications: prev.publications.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const addPublication = () => {
    const newItem: PublicationItem = {
      id: Date.now().toString(),
      type: "Poster",
      citation: "Author, A. A. (Year). Title of contribution. ..."
    };
    setData(prev => ({ ...prev, publications: [newItem, ...prev.publications] }));
  };

  const removePublication = (id: string) => {
    if(window.confirm("Delete this publication?")) {
      setData(prev => ({ ...prev, publications: prev.publications.filter(item => item.id !== id) }));
    }
  };

  const handleSave = () => {
    try {
      localStorage.setItem('cv_data', JSON.stringify(data));
      setIsEditing(false);
    } catch (e) {
      alert("Storage full! Your images might be too large for browser storage.");
    }
  };

  const handleReset = () => {
    if (window.confirm("Reset all content to default template? Your local changes will be lost.")) {
      localStorage.removeItem('cv_data');
      setData(initialData);
      window.location.reload();
    }
  };

  const handleExport = () => {
    const jsonString = JSON.stringify(data, null, 2);
    // Create the full typescript variable export string
    const exportString = `export const initialData: CVData = ${jsonString};`;
    
    navigator.clipboard.writeText(exportString).then(() => {
        alert("已複製程式碼！\n\n請打開專案中的 'data.ts' 檔案，找到 'export const initialData' 部分，將其完全取代為剛複製的內容。\n\n更新檔案後，您的修改就會變成網站的預設內容。");
    }).catch(err => {
        console.error('Failed to copy: ', err);
        console.log(exportString);
        alert("複製失敗，請查看 Console (F12) 並手動複製。");
    });
  };

  return (
    <div className="pb-20 relative">
      {/* Floating Controls */}
      <div className="fixed top-20 right-6 z-30 flex flex-col gap-2 items-end">
        <button
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-full shadow-lg font-medium transition-all w-full justify-center
            ${isEditing 
              ? 'bg-forest-600 text-white hover:bg-forest-700' 
              : 'bg-white text-stone-700 hover:text-forest-600 border border-stone-200'}
          `}
        >
          {isEditing ? <Save size={18} /> : <Edit3 size={18} />}
          {isEditing ? 'Done Editing' : 'Edit CV'}
        </button>

        {isEditing && (
          <>
            <button
              onClick={handleExport}
              className="bg-stone-800 text-stone-200 px-4 py-2 rounded-full shadow-lg font-medium transition-all flex items-center gap-2 hover:bg-stone-900 text-sm w-full justify-center"
              title="Copy code to update data.ts"
            >
              <Copy size={16} />
              Copy Code
            </button>
            <button
              onClick={handleReset}
              className="bg-red-50 text-red-600 px-4 py-2 rounded-full shadow-md font-medium transition-all flex items-center gap-2 hover:bg-red-100 text-sm w-full justify-center"
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </>
        )}
      </div>

      {/* Hero Header */}
      <header className="bg-forest-900 text-forest-50 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1448375240586-dfd8d395ea6c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 tracking-wide">
              <EditableText 
                value={data.name} 
                onChange={(val) => setData(p => ({...p, name: val}))} 
                isEditing={isEditing}
                className="bg-transparent border-none text-white focus:text-stone-900"
              />
            </h1>
            <p className="text-xl md:text-2xl text-forest-200 font-light mb-8">
               <EditableText 
                value={data.title} 
                onChange={(val) => setData(p => ({...p, title: val}))} 
                isEditing={isEditing}
                className="bg-transparent border-forest-500/50 text-inherit focus:text-stone-900"
              />
            </p>

            <div className="grid md:grid-cols-2 gap-6 text-sm md:text-base text-forest-100/90">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <School className="mt-1 shrink-0 opacity-70" size={18} />
                  <div className="w-full">
                    <EditableText 
                      value={data.contact.department} 
                      onChange={(v) => updateContact('department', v)} 
                      isEditing={isEditing}
                      className="focus:text-stone-900 block mb-1"
                    />
                     <EditableText 
                      value={data.contact.university} 
                      onChange={(v) => updateContact('university', v)} 
                      isEditing={isEditing}
                      className="focus:text-stone-900 font-semibold"
                    />
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 shrink-0 opacity-70" size={18} />
                  <EditableText 
                    value={data.contact.fullAddress} 
                    onChange={(v) => updateContact('fullAddress', v)} 
                    isEditing={isEditing}
                    multiline
                    className="focus:text-stone-900"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="shrink-0 opacity-70" size={18} />
                  <EditableText 
                    value={data.contact.phone} 
                    onChange={(v) => updateContact('phone', v)} 
                    isEditing={isEditing}
                    className="focus:text-stone-900"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="shrink-0 opacity-70" size={18} />
                  <EditableText 
                    value={data.contact.email} 
                    onChange={(v) => updateContact('email', v)} 
                    isEditing={isEditing}
                    className="focus:text-stone-900"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-16 max-w-4xl">
        
        {/* Education Section */}
        <SectionWrapper title="Education & Academic Appointments" icon={<GraduationCap size={28} />}>
          <div className="relative border-l-2 border-stone-200 ml-3 space-y-10 pl-8 pb-4">
            {data.education.map((edu) => (
              <div key={edu.id} className="relative group">
                {/* Dot on timeline */}
                <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full border-4 border-white bg-forest-500 shadow-sm" />
                
                <DeleteButton onDelete={() => removeEducation(edu.id)} isEditing={isEditing} />

                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-1">
                   <div className="w-32 shrink-0 font-bold text-forest-700">
                     <EditableText value={edu.period} onChange={(v) => updateEducation(edu.id, 'period', v)} isEditing={isEditing} />
                   </div>
                   <h3 className="text-lg font-bold text-stone-800 w-full">
                     <EditableText value={edu.degree} onChange={(v) => updateEducation(edu.id, 'degree', v)} isEditing={isEditing} />
                   </h3>
                </div>
                
                <div className="text-stone-600 sm:pl-34">
                  <EditableText value={edu.institution} onChange={(v) => updateEducation(edu.id, 'institution', v)} isEditing={isEditing} className="block mb-1 font-medium" />
                  <EditableText value={edu.location} onChange={(v) => updateEducation(edu.id, 'location', v)} isEditing={isEditing} className="text-sm text-stone-500" />
                </div>
              </div>
            ))}
          </div>
          <ListManager onAdd={addEducation} isEditing={isEditing} label="Education" />
        </SectionWrapper>

        {/* Research Projects */}
        <SectionWrapper title="Participating in Research Projects" icon={<Leaf size={28} />}>
          <div className="space-y-6">
            {data.researchProjects.map((project, index) => (
              <div key={project.id} className="relative pl-6 group">
                <span className="absolute left-0 top-2 w-2 h-2 rounded-full bg-forest-300" />
                <DeleteButton onDelete={() => removeProject(project.id)} isEditing={isEditing} />
                <div className="text-stone-700 leading-relaxed text-justify">
                  <EditableText 
                    value={project.citation} 
                    onChange={(v) => updateProject(project.id, v)} 
                    isEditing={isEditing} 
                    multiline 
                  />
                </div>
              </div>
            ))}
          </div>
          <ListManager onAdd={addProject} isEditing={isEditing} label="Project" />
        </SectionWrapper>

        {/* Publications */}
        <SectionWrapper title="Publications & Symposiums" icon={<BookOpen size={28} />}>
          <div className="space-y-8">
            {data.publications.map((pub) => (
              <div key={pub.id} className="relative group bg-stone-50 p-6 rounded-xl border border-stone-100 hover:border-forest-100 hover:shadow-sm transition-all">
                <DeleteButton onDelete={() => removePublication(pub.id)} isEditing={isEditing} />
                
                <div className="flex items-center gap-3 mb-3">
                  <span className={`
                    text-xs font-bold px-2 py-1 rounded uppercase tracking-wider
                    ${pub.type === 'Poster' ? 'bg-amber-100 text-amber-800' : 
                      pub.type === 'Journal' ? 'bg-blue-100 text-blue-800' : 
                      'bg-forest-100 text-forest-800'}
                  `}>
                    {isEditing ? (
                      <select 
                        value={pub.type} 
                        onChange={(e) => updatePublication(pub.id, 'type', e.target.value as any)}
                        className="bg-transparent border-none focus:ring-0 p-0 text-xs font-bold"
                      >
                        <option value="Poster">Poster</option>
                        <option value="Symposium">Symposium</option>
                        <option value="Journal">Journal</option>
                      </select>
                    ) : pub.type}
                  </span>
                </div>

                <div className="text-stone-700 font-serif leading-relaxed">
                   <EditableText 
                    value={pub.citation} 
                    onChange={(v) => updatePublication(pub.id, 'citation', v)} 
                    isEditing={isEditing} 
                    multiline 
                  />
                </div>
              </div>
            ))}
          </div>
          <ListManager onAdd={addPublication} isEditing={isEditing} label="Publication" />
        </SectionWrapper>

      </main>
    </div>
  );
};

export default CVPage;
