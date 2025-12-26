
export interface Biodata {
  // Personal
  fullName: string;
  dob: string;
  age: string;
  height: string;
  gender: string;
  maritalStatus: string;
  religion: string;
  caste: string;
  motherTongue: string;
  bloodGroup: string;
  photoUrl: string;

  // Education & Career
  qualification: string;
  occupation: string;
  company: string;
  income: string;

  // Family
  fatherName: string;
  fatherOccupation: string;
  motherName: string;
  motherOccupation: string;
  brothers: string;
  sisters: string;

  // Contact
  mobile: string;
  email: string;
  city: string;
  state: string;

  // Expectations
  expectations: string;
}

export const initialBiodata: Biodata = {
  fullName: '',
  dob: '',
  age: '',
  height: '',
  gender: 'Male',
  maritalStatus: 'Never Married',
  religion: 'Hindu',
  caste: '',
  motherTongue: '',
  bloodGroup: '',
  photoUrl: '',
  qualification: '',
  occupation: '',
  company: '',
  income: '',
  fatherName: '',
  fatherOccupation: '',
  motherName: '',
  motherOccupation: '',
  brothers: 'None',
  sisters: 'None',
  mobile: '',
  email: '',
  city: '',
  state: '',
  expectations: ''
};
