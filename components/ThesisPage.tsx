
import React, { useState } from 'react';
import { initialThesisData } from '../data';
import { ThesisData, ThesisFigure } from '../types';
import { Anchor, Save, Edit3, Copy, RotateCcw } from 'lucide-react';
import { EditableText, ImageUploader } from './Editable';

const FigureBox = ({ 
  figure, 
  onUpdate, 
  isEditing 
}: { 
  figure: ThesisFigure; 
  onUpdate: (id: string, field: keyof ThesisFigure, value: string) => void;
  isEditing: boolean; 
}) => (
  <div className="my-8 bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
    <div className="bg-stone-100 rounded-lg h-64 md:h-96 flex items-center justify-center mb-4 overflow-hidden relative border border-stone-200/50">
      <ImageUploader 
        src={figure.imageUrl} 
        placeholderType={figure.placeholderType}
        onChange={(base64) => onUpdate(figure.id, 'imageUrl', base64)} 
        isEditing={isEditing} 
      />
    </div>
    <div className="text-sm text-stone-600 px-2">
      <div className="font-bold text-forest-700 mb-1">
        <EditableText 
          value={figure.title} 
          onChange={(v) => onUpdate(figure.id, 'title', v)} 
          isEditing={isEditing} 
        />
      </div>
      <EditableText 
        value={figure.caption} 
        onChange={(v) => onUpdate(figure.id, 'caption', v)} 
        isEditing={isEditing} 
        multiline
      />
    </div>
  </div>
);

const ThesisPage: React.FC = () => {
  const [data, setData] = useState<ThesisData>(() => {
    try {
        const saved = localStorage.getItem('thesis_data');
        return saved ? JSON.parse(saved) : initialThesisData;
    } catch (e) {
        console.error("Failed to load Thesis data", e);
        return initialThesisData;
    }
  });

  const [isEditing, setIsEditing] = useState(false);

  const sections = [
    { id: 'abstract', label: '摘要 Abstract' },
    { id: 'introduction', label: '前言 Introduction' },
    { id: 'materials', label: '材料與方法 Materials & Methods' },
    { id: 'results', label: '結果 Results' },
    { id: 'discussion', label: '討論 Discussion' },
    { id: 'conclusion', label: '結論 Conclusion' },
    { id: 'references', label: '引用文獻 References' },
  ];

  const updateField = (field: keyof ThesisData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const updateFigure = (id: string, field: keyof ThesisFigure, value: string) => {
    setData(prev => ({
      ...prev,
      figures: prev.figures.map(f => f.id === id ? { ...f, [field]: value } : f)
    }));
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const toggleEdit = () => {
    if (isEditing) {
      try {
        localStorage.setItem('thesis_data', JSON.stringify(data));
      } catch (e) {
        alert("Failed to save: Storage might be full (images too big?)");
        return;
      }
    }
    setIsEditing(!isEditing);
  };

  const handleReset = () => {
    if (window.confirm("Reset all thesis content to default template? Your local changes will be lost.")) {
      localStorage.removeItem('thesis_data');
      setData(initialThesisData);
      window.location.reload();
    }
  };

  const handleExport = () => {
    const jsonString = JSON.stringify(data, null, 2);
    // Create the full typescript variable export string
    const exportString = `export const initialThesisData: ThesisData = ${jsonString};`;

    navigator.clipboard.writeText(exportString).then(() => {
      alert("已複製程式碼！\n\n請打開專案中的 'data.ts' 檔案，找到 'export const initialThesisData' 部分，將其完全取代為剛複製的內容。\n\n更新檔案後，您的修改就會變成網站的預設內容。");
    }).catch(err => {
        console.error('Failed to copy: ', err);
        console.log(exportString);
        alert("複製失敗，請查看 Console (F12) 並手動複製。");
    });
  };

  return (
    <div className="relative">
      
       {/* Floating Controls */}
       <div className="fixed top-20 right-6 z-30 flex flex-col gap-2 items-end">
        <button
          onClick={toggleEdit}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-full shadow-lg font-medium transition-all w-full justify-center
            ${isEditing 
              ? 'bg-forest-600 text-white hover:bg-forest-700' 
              : 'bg-white text-stone-700 hover:text-forest-600 border border-stone-200'}
          `}
        >
          {isEditing ? <Save size={18} /> : <Edit3 size={18} />}
          {isEditing ? 'Done Editing' : 'Edit Thesis'}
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

      <div className="container mx-auto px-6 py-12 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar Navigation */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24 bg-white rounded-xl shadow-sm border border-stone-100 p-6">
              <h3 className="text-forest-800 font-bold mb-4 flex items-center gap-2">
                <Anchor size={16} />
                目錄 Table of Contents
              </h3>
              <nav className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="block w-full text-left px-3 py-2 text-sm text-stone-600 hover:text-forest-600 hover:bg-forest-50 rounded transition-colors"
                  >
                    {section.label}
                  </button>
                ))}
              </nav>
              <div className="mt-8 pt-6 border-t border-stone-100">
                <div className="text-xs text-stone-400">
                  <EditableText value={data.date} onChange={(v) => updateField('date', v)} isEditing={isEditing} />
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <div className="mb-10">
              <span className="text-forest-600 font-medium text-sm tracking-wider uppercase mb-2 block">Master Thesis</span>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 leading-tight mb-4">
                <EditableText value={data.title} onChange={(v) => updateField('title', v)} isEditing={isEditing} />
              </h1>
              <h2 className="text-xl md:text-2xl font-serif text-stone-600 mb-6">
                <EditableText value={data.englishTitle} onChange={(v) => updateField('englishTitle', v)} isEditing={isEditing} />
              </h2>
              <div className="flex flex-wrap gap-4 text-sm text-stone-500 border-b border-stone-200 pb-8">
                <span className="flex items-center gap-1">
                  <span className="font-semibold text-stone-900">研究生:</span> 
                  <EditableText value={data.student} onChange={(v) => updateField('student', v)} isEditing={isEditing} />
                </span>
                <span className="hidden sm:inline text-stone-300">|</span>
                <span className="flex items-center gap-1">
                  <span className="font-semibold text-stone-900">指導教授:</span> 
                  <EditableText value={data.advisor} onChange={(v) => updateField('advisor', v)} isEditing={isEditing} />
                </span>
                <span className="hidden sm:inline text-stone-300">|</span>
                <span>{data.date}</span>
              </div>
            </div>

            <article className="prose prose-stone prose-headings:font-serif prose-headings:text-forest-800 prose-a:text-forest-600 max-w-none space-y-16">
              
              {/* Abstract */}
              <section id="abstract" className="scroll-mt-24">
                <h3>摘要 Abstract</h3>
                <div className="bg-forest-50/50 p-6 rounded-lg border-l-4 border-forest-400">
                  <EditableText 
                    value={data.abstract} 
                    onChange={(v) => updateField('abstract', v)} 
                    isEditing={isEditing} 
                    multiline 
                    className="leading-relaxed"
                  />
                  <div className="mt-4 pt-4 border-t border-forest-200 text-sm font-medium text-forest-800">
                    關鍵字：空間異質性、密度制約、競爭、物種共存
                  </div>
                </div>
              </section>

              {/* Introduction */}
              <section id="introduction" className="scroll-mt-24">
                <h3>前言 Introduction</h3>
                <EditableText value={data.introduction} onChange={(v) => updateField('introduction', v)} isEditing={isEditing} multiline />
              </section>

              {/* Materials & Methods */}
              <section id="materials" className="scroll-mt-24">
                <h3>材料與方法 Materials & Methods</h3>
                <EditableText value={data.materials} onChange={(v) => updateField('materials', v)} isEditing={isEditing} multiline />
                
                <FigureBox 
                  figure={data.figures[0]} 
                  onUpdate={updateFigure} 
                  isEditing={isEditing} 
                />
              </section>

              {/* Results */}
              <section id="results" className="scroll-mt-24">
                <h3>結果 Results</h3>
                <EditableText value={data.results} onChange={(v) => updateField('results', v)} isEditing={isEditing} multiline />
                
                <FigureBox 
                  figure={data.figures[1]} 
                  onUpdate={updateFigure} 
                  isEditing={isEditing} 
                />

                <FigureBox 
                  figure={data.figures[2]} 
                  onUpdate={updateFigure} 
                  isEditing={isEditing} 
                />
              </section>

              {/* Discussion */}
              <section id="discussion" className="scroll-mt-24">
                <h3>討論 Discussion</h3>
                <EditableText value={data.discussion} onChange={(v) => updateField('discussion', v)} isEditing={isEditing} multiline />
              </section>

              {/* Conclusion */}
              <section id="conclusion" className="scroll-mt-24">
                <h3>結論 Conclusion</h3>
                <div className="pl-4">
                  <EditableText value={data.conclusion} onChange={(v) => updateField('conclusion', v)} isEditing={isEditing} multiline />
                </div>
              </section>

              {/* References */}
              <section id="references" className="scroll-mt-24 border-t border-stone-200 pt-8">
                <h3>引用文獻 References</h3>
                <div className="text-sm text-stone-600 space-y-3 font-mono">
                   <EditableText value={data.references} onChange={(v) => updateField('references', v)} isEditing={isEditing} multiline />
                </div>
              </section>

            </article>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ThesisPage;
