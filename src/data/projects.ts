/**
 * Your projects, newest first. Text is from your LinkedIn Projects section,
 * your resume and your public GitHub READMEs.
 *
 * To add a project, copy one block and change it. To add a picture, put the
 * file in public/media/projects/ and set `image` to '/media/projects/<file>'.
 * Videos (.mp4 or .webm) also work in `image`.
 */

export type ProjectKind =
  | 'Major project'
  | 'Mini project'
  | 'Course project'
  | 'Student team'
  | 'B.Tech project'
  | 'Side project'

export type Project = {
  /** Used for links like #tribometer. Lowercase, no spaces. */
  id: string
  title: string
  kind: ProjectKind
  when?: string
  summary: string
  points?: string[]
  status?: string
  image?: string
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    id: 'idex-printer',
    title: 'Desktop FDM printer – IDEX dual-extrusion conversion',
    kind: 'Side project',
    when: '2026',
    summary:
      'Converted a single-extrusion desktop FDM printer (an Ender) into an IDEX (independent dual extrusion) system, for dual-material printing, mirror mode and duplication mode.',
    points: [
      'This was Shreya and Aditi\'s project; I helped them and did the mechanical part. I designed and 3D printed the extra parts, including the second extruder carriage and the motor mount and drive for the second toolhead, and fitted them to the original Ender frame without changing its structure.',
      'I did the mechanical theory, calculations, some analysis and research, and checked the limit switches and motors.',
      'They tested the motors before installation (I helped with some of it) and did the firmware (Marlin) and the other software.',
    ],
    image: '/media/projects/idex-printer.jpg',
    links: [{ label: 'CAD Crowd page', href: 'https://www.cadcrowd.com/3d-models/desktop-fdm-printer-idex-dual-extrusion-conversion' }],
  },
  {
    id: 'tribometer',
    title: 'Modular pin-on-disc tribometer',
    kind: 'Major project',
    when: 'M.Tech, Jul 2025 – present',
    summary:
      'An open-source, low-cost pin-on-disc tribometer built to the ASTM G99-17 standard for measuring the coefficient of friction.',
    points: [
      'Frame: 4040 T-slot aluminium, checked in ANSYS (static structural).',
      'Drive: AC servo with an AASD-15A driver and a timing-pulley drive; closed-loop speed control on an Arduino Mega.',
      'Sensing: load cell for friction force, with a calibration routine.',
      'Raspberry Pi 5 HMI in Python/MATLAB for live plots, CoF calculation and logging; a web HMI simulator is on GitHub Pages.',
    ],
    status: 'Built and tested, with results; refining the system before writing it up for publication.',
    links: [
      { label: 'Code', href: 'https://github.com/satya-arunteja/Modular-cost-effective-Tribometer' },
      { label: 'HMI simulator', href: 'https://satya-arunteja.github.io/Modular-cost-effective-Tribometer/' },
    ],
  },
  {
    id: 'cnc-plotter',
    title: 'PPP Cartesian robot – CNC plotter (GRBL/FluidNC)',
    kind: 'Course project',
    when: 'Robotics course mini-project, 2025',
    summary:
      'Built a PPP Cartesian plotter: ESP32 with GRBL/FluidNC, stepper motion control and a Wi-Fi web UI for G-code streaming; image → G-code pipeline for 2D plotting with sub-millimeter repeatability across test patterns.',
  },
  {
    id: 'smart-helmet',
    title: 'Smart helmet for rider safety',
    kind: 'Course project',
    when: 'Product Design & Development, 2025',
    summary:
      'Team course project in Product Design & Development, taken to concept stage. We surveyed 500+ riders, screened concepts, and arrived at a feasible design with drowsiness monitoring, alcohol detection and an ignition interlock.',
  },
  {
    id: 'solar-tracker',
    title: 'Dual-axis solar tracker (ESP32)',
    kind: 'Mini project',
    when: 'Oct – Dec 2024',
    summary:
      "A solar panel that tracks the light on two axes, using LDR/phototransistor feedback and closed-loop control on an ESP32. In controlled tests it gave up to 60% more energy than a fixed panel. Power trends went to a ThingsBoard dashboard, and a Unity model showed the panel's motion live from serial telemetry.",
  },
  {
    id: 'ventilator',
    title: 'Motor-driven ventilator mechanism',
    kind: 'Mini project',
    when: '2024',
    summary:
      'Mini project that automates a manual resuscitation (Ambu) bag. A NEMA17 stepper drives a rack-and-pinion mechanism that compresses the bag, and the step count sets the tidal volume (settings aligned to 6–8 mL/kg of ideal body weight). Mouth-pressure (MPX5010DP) and SpO₂ readings adjust the tidal volume and the inhale/exhale rate, and are shown on a monitoring dashboard.',
  },
  {
    id: 'smart-gym-locker',
    title: 'Smart gym locker (ESP32, RFID)',
    kind: 'Mini project',
    when: 'IoT lab mini project (one lab day a week)',
    summary:
      'An IoT-based secure locker system using ESP32, RFID authentication, and the ThingsBoard platform for remote monitoring and control.',
    points: [
      'RFID cards assign lockers first-come, first-served, with timed, exclusive access.',
      'ThingsBoard dashboard for locker status, access logs and remote unlock.',
      'Alert if a locker is left open for more than 30 minutes; a servo pushes the door open for the user.',
    ],
    image: '/media/projects/smart-gym-locker.png',
    links: [{ label: 'Code', href: 'https://github.com/satya-arunteja/Smart-Gym-Locker-ESP32-RFID' }],
  },
  {
    id: 'weld-modal',
    title: 'Modal analysis of butt-weld joints',
    kind: 'B.Tech project',
    when: 'Jan – Jul 2020',
    summary:
      'We modelled butt-weld joints with different weld bead geometries in CATIA V5 and used modal analysis in ANSYS to find the optimum joint configuration from its natural frequencies.',
    points: [
      'Five joint types: single-V, double-V, single-U, double-U and square groove, in ASTM A36 steel plates 10 mm thick and 100 mm long, with E7018 weld metal.',
    ],
    image: '/media/projects/weld-modal.jpg',
  },
  {
    id: 'baja',
    title: 'BAJA SAE India 2019 – powertrain CAD',
    kind: 'Student team',
    when: 'Aug 2018 – Sep 2019',
    summary:
      'Main CAD member of the powertrain team in Team XLR8, a 25-member student team at BAJA SAE India 2019. I also did CAD and analysis across the rest of the vehicle design, in CATIA, SolidWorks and ANSYS.',
    image: '/media/projects/baja-roll-cage.jpg',
    points: [
      'I designed the roll cage and the gearbox (power transmission).',
      'Our team cleared the virtual round at Chitkara University (July 2018): 120th of 295 teams and 2nd in Andhra Pradesh. We qualified for the final round at IIT Ropar (March 2019); due to a few issues, we did not take part in it.',
    ],
  },
]

/** Filter buttons above the list, in this order. */
export const kinds: ProjectKind[] = [
  'Major project',
  'Mini project',
  'Course project',
  'Student team',
  'B.Tech project',
  'Side project',
]
