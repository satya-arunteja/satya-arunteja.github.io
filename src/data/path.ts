/**
 * The "Path" section: one ID-style card per place you worked or studied.
 *
 * Front of each card: where, what, which years.
 * Back of each card: what you did there, in your own words (from your resume
 * and LinkedIn About). A card with no `back` does not flip.
 *
 * Newest first. Years only, no months or join dates.
 */

export type PathIcon = 'robot' | 'teach' | 'plant' | 'cad' | 'car' | 'cap' | 'gear'

export type PathEntry = {
  /** Short code printed on the card's top band. */
  tag: string
  kind: 'Work' | 'Study' | 'Internship'
  role: string
  org: string
  years: string
  icon: PathIcon
  /** Lines shown on the back of the card. */
  back?: string[]
  /** Optional link on the back, to a project on this page. */
  link?: { text: string; href: string }
}

export const path: PathEntry[] = [
  {
    tag: 'IITM HTIC',
    kind: 'Work',
    role: 'Mechatronics Engineer',
    org: 'IITM HTIC MedTech Incubator, Chennai',
    years: '2026 – now',
    icon: 'robot',
    back: [
      'Project ANU (robotic ultrasound), IGRS. Joined as an intern; converted to full-time.',
      'Robot end effector: mechanical design and SolidWorks CAD through design iterations to a manufactured part. V2.0 was on the robot shown at CUSP.',
      'Prototyping and 3D printing, the electronics and actuation of mechatronic systems, and hands-on work on the robot itself.',
    ],
  },
  {
    tag: 'NITK',
    kind: 'Work',
    role: 'Teaching Assistant',
    org: 'NITK Surathkal',
    years: '2025 – 2026',
    icon: 'teach',
    back: [
      'Took ME111 Engineering Graphics sessions for 80+ first-year students (manual drafting on A2/A3 sheets, CAD basics) and evaluated assignments.',
      'Guided 30+ students in the first-year workshop lab.',
    ],
  },
  {
    tag: 'NITK',
    kind: 'Study',
    role: 'M.Tech, Mechatronics Engineering',
    org: 'National Institute of Technology Karnataka (NITK Surathkal)',
    years: '2024 – 2026',
    icon: 'cap',
    back: [
      'Major project: modular pin-on-disc tribometer (AC servo drive, Arduino Mega closed-loop speed control, load-cell friction measurement).',
      'Course and lab projects: CNC plotter (PPP Cartesian robot), dual-axis solar tracker, ventilator mechanism, smart helmet, smart gym locker.',
    ],
    link: { text: 'See the tribometer', href: '#tribometer' },
  },
  {
    tag: 'NTPC',
    kind: 'Work',
    role: 'Graduate Apprentice Trainee',
    org: 'NTPC Simhadri (2000 MW), Visakhapatnam',
    years: '2022 – 2023',
    icon: 'plant',
    back: [
      'Worked with plant engineers and senior managers on troubleshooting and scheduled maintenance of mechanical and electrical equipment (CHP, boiler, turbine).',
      'Learned how the plant runs, from field sensors to DCS/PLC control.',
    ],
  },
  {
    tag: 'FREELANCE',
    kind: 'Work',
    role: 'Freelance CAD & FEA Design Engineer',
    org: 'Self-employed, remote',
    years: '2020 – 2021',
    icon: 'cad',
    back: [
      'Delivered CAD, FEA and CFD projects for clients via Internshala, Upwork and referrals (SolidWorks, CATIA, ANSYS).',
    ],
  },
  {
    tag: 'GVPCE',
    kind: 'Study',
    role: 'B.Tech, Mechanical Engineering',
    org: 'Gayatri Vidya Parishad College of Engineering (Autonomous)',
    years: '2017 – 2020',
    icon: 'car',
    back: [
      'BAJA SAEINDIA 2019, Team XLR8: Powertrain/Transmission team, Member & CAD Lead. Designed the roll cage and the gearbox (power transmission); led full-vehicle CATIA V5 CAD integration; ran ANSYS structural checks for off-road load cases.',
      'Virtual round: 120th of 295 teams, 2nd in Andhra Pradesh. Qualified for the final round at IIT Ropar, March 2019; due to a few issues, the team did not take part in it.',
      'B.Tech project: modal analysis of butt-weld joints.',
    ],
    link: { text: 'See the BAJA work', href: '#baja' },
  },
  {
    tag: 'BHEL',
    kind: 'Internship',
    role: 'Summer Intern',
    org: 'Bharat Heavy Electricals Ltd (Heavy Plates and Vessels), Visakhapatnam',
    years: '2019',
    icon: 'plant',
    back: [
      'Industrial training of 8 weeks in the B.Tech curriculum.',
      'Studied and explored the engineering principles and work flow in different departments; interacted daily with department managers, supervisors and employees on running projects.',
      'Surface NDT (non-destructive testing), material handling and logistics, technical documentation and reporting.',
    ],
  },
  {
    tag: 'GPT NARSIPATNAM',
    kind: 'Study',
    role: 'Diploma, Mechanical Engineering',
    org: 'Govt. Polytechnic College, Narsipatnam',
    years: '2014 – 2017',
    icon: 'cap',
    back: [
      'Did a simple project on a lawn mower.',
      'Did AutoCAD and CATIA courses at IGIAT.',
    ],
  },
  {
    tag: 'UNIPARTS',
    kind: 'Internship',
    role: 'Industrial Trainee (Diploma)',
    org: 'Uniparts India Ltd, Atchuthapuram',
    years: '2016',
    icon: 'gear',
    back: [
      'Diploma industrial training at a maker of hydraulic cylinders and linkage assemblies for OEMs such as Caterpillar, Bobcat and Kubota.',
      'Rotated through 8 production departments, from alloy steel bar cutting and CNC/VMC machining to MIG welding, robotic welding cells and induction hardening.',
      'Hands-on with quality checks: CMM measurement, Rockwell hardness testing and hydraulic pressure testing at 200+ bar.',
    ],
  },
]

/** Courses and certificates, from your old resume. Years only. */
export const courses: { years: string; name: string; by: string }[] = [
  { years: '2020', name: 'Siemens NX', by: 'Siemens (online)' },
  { years: '2019', name: 'CATIA', by: 'Dassault Systèmes training programme at GVP College of Engineering' },
  { years: '2018', name: 'Solid Edge Fundamentals', by: 'Siemens, Visakhapatnam' },
  { years: '2017 – 2018', name: 'Basics of Engineering Drawing', by: 'Siemens, Visakhapatnam' },
  { years: '2017', name: 'CATIA', by: 'Indo-German Institute of Advanced Technology (IGIAT), Visakhapatnam' },
  { years: '2017', name: 'AutoCAD', by: 'Indo-German Institute of Advanced Technology (IGIAT), Visakhapatnam' },
]
