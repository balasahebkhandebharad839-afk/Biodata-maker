
import React, { useState, useCallback, useRef } from 'react';
import { BiodataForm } from './components/BiodataForm';
import { BiodataPreview } from './components/BiodataPreview';
import { Biodata, initialBiodata } from './types';
import { Download, Eye } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const App: React.FC = () => {
  const [data, setData] = useState<Biodata>(initialBiodata);
  const previewRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleUpdate = useCallback((newData: Partial<Biodata>) => {
    setData(prev => ({ ...prev, ...newData }));
  }, []);

  const downloadPDF = async () => {
    if (!previewRef.current) return;
    
    setIsGenerating(true);
    try {
      const element = previewRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${data.fullName || 'Marriage-Biodata'}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-orange-50/30">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-orange-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🕉️</span>
            <h1 className="text-xl font-bold text-orange-800 traditional-font">Sanskriti Biodata</h1>
          </div>
          <button
            onClick={downloadPDF}
            disabled={isGenerating}
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-semibold transition-all transform active:scale-95 disabled:opacity-50"
          >
            <Download size={20} />
            {isGenerating ? 'Generating...' : 'Download PDF'}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Form Section */}
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-orange-100 overflow-hidden">
             <div className="mb-6 border-b border-orange-100 pb-4">
                <h2 className="text-2xl font-bold text-orange-900 traditional-font flex items-center gap-2">
                  <span className="bg-orange-100 p-2 rounded-lg">📝</span> Fill Details
                </h2>
                <p className="text-gray-500 text-sm">Create your professional marriage profile in minutes.</p>
             </div>
             <BiodataForm data={data} onUpdate={handleUpdate} />
          </div>

          {/* Preview Section - Sticky for Desktop */}
          <div className="lg:sticky lg:top-24">
             <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-orange-900 traditional-font flex items-center gap-2">
                  <Eye className="text-orange-600" /> Live Preview
                </h2>
                <div className="text-xs text-orange-600 font-medium px-2 py-1 bg-orange-100 rounded-full">
                  Format: A4 Printable
                </div>
             </div>
             <div className="bg-white rounded-2xl shadow-2xl border border-orange-100 overflow-hidden">
                <div className="w-full overflow-auto max-h-[85vh]">
                   <BiodataPreview data={data} previewRef={previewRef} />
                </div>
             </div>
          </div>

        </div>
      </main>

      <footer className="mt-20 py-10 bg-orange-900 text-orange-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg traditional-font mb-2">Designed for Indian Weddings & Traditions</p>
          <p className="text-sm opacity-70">Perfect for WordPress embedding using HTML Block or iFrame</p>
          <div className="mt-4 flex justify-center gap-4 text-2xl">
            <span>🪔</span><span>🕉️</span><span>🚩</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
