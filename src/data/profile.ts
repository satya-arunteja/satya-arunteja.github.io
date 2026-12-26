/**
 * Everything about you that the front page shows.
 *
 * Edit the text here; you never need to touch the components.
 * Every line below comes from your LinkedIn profile or your resume.
 */

export const profile = {
  name: 'Satya ArunTeja',
  title: 'Mechatronics Engineer',

  // Replace public/media/profile.jpg with a new photo (same file name) to update it.
  photo: '/media/profile.jpg',

  // First paragraph of your LinkedIn About, word for word.
  intro:
    "I'm a mechatronics engineer at the IITM HTIC MedTech Incubator in Chennai, working as a roboticist in a medical robotics R&D team on Project ANU (IGRS), a robotic ultrasound system. My work covers mechanism and end-effector design in SolidWorks, prototyping and 3D printing, the electronics and actuation of mechatronic systems, and hands-on work on the robot itself.",

  email: 'satya.arunteja48@gmail.com',
  github: 'https://github.com/satya-arunteja',
  linkedin: 'https://www.linkedin.com/in/satya-arunteja/',

  // Your resume, without the phone number. Replace the file to update it.
  cv: '/pdf/Satya_ArunTeja_Resume.pdf',
}

export type Experience = {
  role: string
  org: string
  /** Which small icon to draw beside it. */
  icon: 'robot' | 'teach' | 'plant' | 'cad' | 'car'
}

// No dates on the front page, only role and organisation.
export const experience: Experience[] = [
  { role: 'Mechatronics Engineer', org: 'IITM HTIC MedTech Incubator, Chennai', icon: 'robot' },
  { role: 'Teaching Assistant', org: 'NITK Surathkal', icon: 'teach' },
  { role: 'Graduate Apprentice Trainee', org: 'NTPC Simhadri (2000 MW)', icon: 'plant' },
  { role: 'Freelance CAD & FEA Design Engineer', org: 'Self-employed', icon: 'cad' },
  { role: 'Powertrain Engineer, CAD & Analysis', org: 'BAJA SAEINDIA, Team XLR8', icon: 'car' },
]

export type Education = {
  degree: string
  field: string
  school: string
  year: string
  /** Optional line under the degree, with a link to a project on this page. */
  note?: { label: string; text: string; href: string }
}

export const education: Education[] = [
  {
    degree: 'M.Tech',
    field: 'Mechatronics Engineering',
    school: 'National Institute of Technology Karnataka (NITK Surathkal)',
    year: '2026',
    note: { label: 'Major project', text: 'Modular pin-on-disc tribometer', href: '#tribometer' },
  },
  {
    degree: 'B.Tech',
    field: 'Mechanical Engineering',
    school: 'Gayatri Vidya Parishad College of Engineering (Autonomous)',
    year: '2020',
  },
  {
    degree: 'Diploma',
    field: 'Mechanical Engineering',
    school: 'Govt. Polytechnic College, Narsipatnam',
    year: '2017',
  },
]
