/**
 * "CAD and analysis": design work shown as picture sets.
 *
 * Text comes from your old portfolio deck, your old resume and LinkedIn,
 * trimmed. Pictures are in public/media/cad/ and carry a small
 * "© Satya ArunTeja" mark (tools/prep_images.py adds it).
 *
 * The first picture of each set is the big one; the rest show as thumbnails.
 */

export type CadItem = {
  id: string
  title: string
  /** Tools used, shown as small tags. */
  tools: string[]
  when?: string
  lines: string[]
  images: { src: string; caption: string }[]
}

const m = (f: string) => `/media/cad/${f}`

export const cad: CadItem[] = [
  {
    id: 'cad-idex',
    title: 'Desktop FDM printer: IDEX dual-extrusion conversion',
    tools: ['3D printing', 'Side project'],
    when: '2026',
    lines: [
      'My mechanical part of the conversion: a second extruder carriage, the motor mount and drive for the second toolhead, and the other extra parts, designed to fit the original Ender frame and 3D printed.',
    ],
    images: [
      { src: m('idex-printer.jpg'), caption: 'Printer with both toolheads' },
      { src: m('idex-carriages.jpg'), caption: 'The two carriages on the X axis' },
      { src: m('idex-side.jpg'), caption: 'Side view' },
    ],
  },
  {
    id: 'cad-baja',
    title: 'BAJA SAE India 2019: roll cage and gearbox',
    tools: ['CATIA V5', 'SolidWorks', 'ANSYS'],
    when: '2018 – 2019',
    lines: [
      'Team XLR8, GVP College of Engineering. I designed the roll cage and the gearbox (power transmission).',
      'I also did CAD and analysis across the rest of the vehicle design, in CATIA, SolidWorks and ANSYS.',
    ],
    images: [
      { src: m('baja-roll-cage.jpg'), caption: 'Roll cage and wheel assembly' },
      { src: m('baja-gearbox.jpg'), caption: 'Gear pair, meshed in ANSYS' },
      { src: m('baja-belt-drive.jpg'), caption: 'Belt drive (CATIA V5)' },
      { src: m('baja-belt-drive-render.jpg'), caption: 'Belt drive, rendered (CATIA V5)' },
      { src: m('baja-shock.jpg'), caption: 'Shock absorber (SolidWorks)' },
      { src: m('baja-shock-2.jpg'), caption: 'Shock absorber, front view (SolidWorks)' },
    ],
  },
  {
    id: 'cad-weld',
    title: 'Analysis of optimum butt-welding joint',
    tools: ['CATIA V5', 'ANSYS'],
    when: 'B.Tech project, 2020',
    lines: [
      'Natural frequency of five butt-weld joint geometries: single-V, double-V, single-U, double-U and square groove.',
      'ASTM A36 steel plates, 10 mm thick and 100 mm long, with E7018 weld metal. Modelled in CATIA, meshed with tetrahedral elements and run as a modal analysis in ANSYS.',
    ],
    images: [
      { src: m('weld-1-mode.jpg'), caption: 'Mode shape, joint 1' },
      { src: m('weld-1-model.jpg'), caption: 'Meshed model, joint 1' },
      { src: m('weld-2-model.jpg'), caption: 'Meshed model, joint 2' },
      { src: m('weld-2-mode.jpg'), caption: 'Mode shape, joint 2' },
      { src: m('weld-3-model.jpg'), caption: 'Meshed model, joint 3' },
      { src: m('weld-3-mode.jpg'), caption: 'Mode shape, joint 3' },
      { src: m('weld-4-model.jpg'), caption: 'Meshed model, joint 4' },
      { src: m('weld-4-mode.jpg'), caption: 'Mode shape, joint 4' },
      { src: m('weld-5-model.jpg'), caption: 'Meshed model, joint 5' },
      { src: m('weld-5-mode.jpg'), caption: 'Mode shape, joint 5' },
    ],
  },
  {
    id: 'cad-quadcopter',
    title: 'Quadcopter (drone)',
    tools: ['SolidWorks'],
    lines: [
      'Quadcopter CAD made with what I learned in a Siemens online seminar on modelling complex 3D shapes.',
    ],
    images: [
      { src: m('quadcopter.jpg'), caption: 'Isometric view' },
      { src: m('quadcopter-views.jpg'), caption: 'Top and front views' },
      { src: m('quadcopter-4views.jpg'), caption: 'Four views' },
    ],
  },
  {
    id: 'cad-tesla-v',
    title: 'Davies Tesla Concept Model V',
    tools: ['CATIA V5', 'SolidWorks'],
    lines: [
      'Personal project to practise reverse engineering: a 3D model of a vertical take-off and landing passenger aircraft concept, based on the original design specifications.',
      'Started in CATIA, finished in SolidWorks.',
    ],
    images: [
      { src: m('tesla-v-render.jpg'), caption: 'Render' },
      { src: m('tesla-v-iso.jpg'), caption: 'Isometric view' },
      { src: m('tesla-v-side.jpg'), caption: 'Front and side views' },
      { src: m('tesla-v-4views.jpg'), caption: 'Four views' },
    ],
  },
  {
    id: 'cad-stirling',
    title: 'Vertical Stirling hot-air engine',
    tools: ['SolidWorks'],
    lines: [
      'From drawing sheet to 3D model: parts and assembly modelled from an open-source drawing set.',
    ],
    images: [
      { src: m('stirling-model.jpg'), caption: '3D model' },
      { src: m('stirling-sheet.jpg'), caption: 'Open-source drawing sheet used as the reference' },
    ],
  },
  {
    id: 'cad-puzzle',
    title: 'Interlocking puzzle assembly',
    tools: ['Assembly'],
    lines: ['Made the assembly from 18 pieces: 17 brown and 1 red.'],
    images: [{ src: m('puzzle.jpg'), caption: 'Assembled puzzle' }],
  },
  {
    id: 'cad-brochure',
    title: 'Team XLR8 sponsorship brochure',
    tools: ['Adobe InDesign'],
    when: '2018 – 2019',
    lines: [
      'Besides the vehicle, our team made a brochure to present the team and attract sponsors.',
    ],
    images: [
      { src: m('brochure-cover.jpg'), caption: 'Cover' },
      { src: m('brochure-team.jpg'), caption: 'About Team XLR8' },
      { src: m('brochure-expenditure.jpg'), caption: 'Expenditure' },
      { src: m('brochure-why.jpg'), caption: 'Why sponsor us' },
      { src: m('brochure-hierarchy.jpg'), caption: 'Sponsorship levels' },
      { src: m('brochure-help.jpg'), caption: 'Other ways to help' },
    ],
  },
]
