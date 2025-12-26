
import React from 'react';
import { Biodata } from '../types';

interface Props {
  data: Biodata;
  previewRef: React.RefObject<HTMLDivElement>;
}

export const BiodataPreview: React.FC<Props> = ({ data, previewRef }) => {
  const DataRow = ({ label, value }: { label: string, value: string }) => (
    <div className="flex border-b border-orange-50 py-2 last:border-0">
      <span className="w-1/3 text-orange-800 font-semibold text-sm traditional-font">{label}:</span>
      <span className="w-2/3 text-gray-800 text-sm">{value || '---'}</span>
    </div>
  );

  const SectionTitle = ({ title }: { title: string }) => (
    <div className="relative flex items-center my-6">
      <div className="flex-grow border-t border-orange-200"></div>
      <span className="flex-shrink mx-4 text-orange-900 font-bold traditional-font uppercase tracking-widest text-base">
        {title}
      </span>
      <div className="flex-grow border-t border-orange-200"></div>
    </div>
  );

  return (
    <div 
      ref={previewRef} 
      className="w-full aspect-[1/1.414] bg-white p-10 relative shadow-inner overflow-hidden"
      style={{ minWidth: '595px', minHeight: '842px' }} // Standard A4 at 72dpi
    >
      {/* Decorative Border */}
      <div className="absolute inset-4 border-4 border-orange-700/20 rounded-lg pointer-events-none"></div>
      <div className="absolute inset-6 border border-orange-600/10 rounded-lg pointer-events-none"></div>

      {/* Ganesh Icon Corners (Simulated with text/svg) */}
      <div className="absolute top-8 left-8 text-orange-700 opacity-20 text-3xl">🕉️</div>
      <div className="absolute top-8 right-8 text-orange-700 opacity-20 text-3xl">🕉️</div>
      <div className="absolute bottom-8 left-8 text-orange-700 opacity-20 text-3xl">🕉️</div>
      <div className="absolute bottom-8 right-8 text-orange-700 opacity-20 text-3xl">🕉️</div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Top Heading */}
        <div className="text-center mb-8">
          <p className="text-orange-800 font-bold text-xl traditional-font tracking-widest animate-pulse">
            🕉️ OM SHRI GANESHAYAY NAMAH 🕉️
          </p>
          <h1 className="text-3xl font-bold text-orange-900 mt-4 traditional-font italic">
            MARRIAGE BIODATA
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-orange-600 to-transparent mx-auto mt-2"></div>
        </div>

        {/* Profile Header Row */}
        <div className="flex gap-8 items-start mb-6">
          {/* Passport Photo */}
          <div className="flex-shrink-0">
            <div className="w-36 h-44 bg-orange-50 border-4 border-white shadow-xl rounded overflow-hidden flex items-center justify-center">
              {data.photoUrl ? (
                <img src={data.photoUrl} alt="Biodata Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center p-4">
                  <span className="text-4xl block mb-2">📸</span>
                  <span className="text-[10px] text-orange-400 uppercase font-bold">Photo</span>
                </div>
              )}
            </div>
          </div>

          {/* Key Personal Header */}
          <div className="flex-grow pt-4">
            <h2 className="text-2xl font-bold text-orange-950 traditional-font mb-1 uppercase tracking-wider">
              {data.fullName || "Your Full Name"}
            </h2>
            <div className="flex flex-wrap gap-2 mb-4">
               {data.dob && <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full font-medium">Born: {new Date(data.dob).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'})}</span>}
               {data.age && <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full font-medium">{data.age} Years</span>}
               {data.height && <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full font-medium">{data.height} Height</span>}
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="flex-grow overflow-hidden">
          <SectionTitle title="Personal Profile" />
          <div className="grid grid-cols-2 gap-x-10 px-4">
            <div className="space-y-0">
              <DataRow label="Religion" value={data.religion} />
              <DataRow label="Caste" value={data.caste} />
              <DataRow label="Mother Tongue" value={data.motherTongue} />
              <DataRow label="Marital Status" value={data.maritalStatus} />
            </div>
            <div className="space-y-0">
              <DataRow label="Blood Group" value={data.bloodGroup} />
              <DataRow label="City" value={data.city} />
              <DataRow label="State" value={data.state} />
              <DataRow label="Gender" value={data.gender} />
            </div>
          </div>

          <SectionTitle title="Education & Professional" />
          <div className="px-4">
            <DataRow label="Qualification" value={data.qualification} />
            <DataRow label="Occupation" value={data.occupation} />
            <DataRow label="Company" value={data.company} />
            <DataRow label="Annual Income" value={data.income} />
          </div>

          <SectionTitle title="Family Background" />
          <div className="grid grid-cols-2 gap-x-10 px-4">
            <div className="space-y-0">
              <DataRow label="Father's Name" value={data.fatherName} />
              <DataRow label="Father's Work" value={data.fatherOccupation} />
              <DataRow label="Brothers" value={data.brothers} />
            </div>
            <div className="space-y-0">
              <DataRow label="Mother's Name" value={data.motherName} />
              <DataRow label="Mother's Work" value={data.motherOccupation} />
              <DataRow label="Sisters" value={data.sisters} />
            </div>
          </div>

          <SectionTitle title="Contact Information" />
          <div className="grid grid-cols-2 gap-x-10 px-4">
            <DataRow label="Mobile" value={data.mobile} />
            <DataRow label="Email" value={data.email} />
          </div>

          {data.expectations && (
            <>
              <SectionTitle title="Partner Expectations" />
              <div className="px-4 text-gray-700 italic leading-relaxed text-sm bg-orange-50/30 p-4 rounded-lg border-l-4 border-orange-300">
                "{data.expectations}"
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-auto pt-8">
           <div className="w-16 h-1 bg-orange-200 mx-auto mb-2"></div>
           <p className="text-[10px] uppercase text-orange-900 font-bold tracking-[0.3em]">
             Shubh Vivah • Happy Journey Ahead
           </p>
        </div>
      </div>
    </div>
  );
};
