
import React, { ChangeEvent } from 'react';
import { Biodata } from '../types';
import { Camera, User, BookOpen, Users, Phone, Heart } from 'lucide-react';

interface Props {
  data: Biodata;
  onUpdate: (newData: Partial<Biodata>) => void;
}

export const BiodataForm: React.FC<Props> = ({ data, onUpdate }) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onUpdate({ [name]: value });
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ photoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const SectionHeader = ({ icon: Icon, title }: { icon: any, title: string }) => (
    <div className="flex items-center gap-2 mt-8 mb-4 border-l-4 border-orange-500 pl-3">
      <Icon size={18} className="text-orange-600" />
      <h3 className="font-bold text-gray-800 uppercase tracking-wider text-sm">{title}</h3>
    </div>
  );

  const InputField = ({ label, name, type = "text", placeholder, options }: { 
    label: string, 
    name: keyof Biodata, 
    type?: string, 
    placeholder?: string,
    options?: string[]
  }) => (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-gray-600 uppercase">{label}</label>
      {type === 'select' ? (
        <select
          name={name}
          value={data[name] as string}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-sm bg-gray-50"
        >
          {options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={data[name] as string}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-sm bg-gray-50"
        />
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Photo Upload */}
      <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-orange-200 rounded-xl bg-orange-50/50">
        <div className="relative w-32 h-40 bg-white rounded-lg shadow-md overflow-hidden border-2 border-white flex items-center justify-center">
          {data.photoUrl ? (
            <img src={data.photoUrl} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <User size={48} className="text-orange-200" />
          )}
          <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
            <Camera className="text-white" />
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
          </label>
        </div>
        <p className="mt-3 text-sm font-medium text-orange-700">Passport Size Photo</p>
        <p className="text-xs text-orange-500 opacity-70">Recommended: Clear portrait background</p>
      </div>

      <SectionHeader icon={User} title="Personal Details" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField label="Full Name" name="fullName" placeholder="Enter Full Name" />
        <InputField label="Date of Birth" name="dob" type="date" />
        <InputField label="Age" name="age" type="number" placeholder="Age" />
        <InputField label="Height" name="height" placeholder="e.g. 5'10\"" />
        <InputField label="Gender" name="gender" type="select" options={['Male', 'Female', 'Other']} />
        <InputField label="Marital Status" name="maritalStatus" type="select" options={['Never Married', 'Divorced', 'Widowed', 'Awaiting Divorce']} />
        <InputField label="Religion" name="religion" placeholder="e.g. Hindu" />
        <InputField label="Caste / Sub-caste" name="caste" placeholder="e.g. Brahmin / Goud" />
        <InputField label="Mother Tongue" name="motherTongue" placeholder="e.g. Hindi, Marathi" />
        <InputField label="Blood Group" name="bloodGroup" type="select" options={['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']} />
      </div>

      <SectionHeader icon={BookOpen} title="Education & Career" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField label="Highest Qualification" name="qualification" placeholder="e.g. B.Tech Computer Science" />
        <InputField label="Occupation" name="occupation" placeholder="e.g. Software Engineer" />
        <InputField label="Company Name" name="company" placeholder="e.g. Google India" />
        <InputField label="Annual Income" name="income" placeholder="e.g. 15 LPA" />
      </div>

      <SectionHeader icon={Users} title="Family Details" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField label="Father's Name" name="fatherName" placeholder="Father's Name" />
        <InputField label="Father's Occupation" name="fatherOccupation" placeholder="Father's Occupation" />
        <InputField label="Mother's Name" name="motherName" placeholder="Mother's Name" />
        <InputField label="Mother's Occupation" name="motherOccupation" placeholder="Mother's Occupation" />
        <InputField label="Brothers" name="brothers" type="select" options={['None', '1', '2', '3+']} />
        <InputField label="Sisters" name="sisters" type="select" options={['None', '1', '2', '3+']} />
      </div>

      <SectionHeader icon={Phone} title="Contact Details" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField label="Mobile Number" name="mobile" placeholder="+91 XXXXXXXXXX" />
        <InputField label="Email Address" name="email" type="email" placeholder="example@email.com" />
        <InputField label="City" name="city" placeholder="e.g. Mumbai" />
        <InputField label="State" name="state" placeholder="e.g. Maharashtra" />
      </div>

      <SectionHeader icon={Heart} title="Partner Expectations" />
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-600 uppercase">Description</label>
        <textarea
          name="expectations"
          value={data.expectations}
          onChange={handleChange}
          rows={3}
          placeholder="Describe your ideal partner (e.g., career-oriented, family-loving, etc.)"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-sm bg-gray-50 resize-none"
        />
      </div>
    </div>
  );
};
