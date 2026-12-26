/**
 * The six panels beside your name on the front page (3 x 2 on a laptop).
 *
 * A panel with no `src` shows as a dashed placeholder. To fill one, put a
 * photo (.jpg/.png) or a short clip (.mp4/.webm, it loops silently) in
 * public/media/projects/ and set `src` to '/media/projects/<file>'.
 * For a clip, a `poster` image shows while it loads.
 */

export type Panel = {
  label: string
  src?: string
  poster?: string
  /** Where the panel links: a project card on this page, like '#ventilator'. */
  href?: string
}

export const panels: Panel[] = [
  { label: 'Pin-on-disc tribometer', href: '#tribometer' },
  { label: 'Ventilator mechanism', href: '#ventilator' },
  { label: 'Dual-axis solar tracker', href: '#solar-tracker' },
  { label: 'Smart gym locker', href: '#smart-gym-locker', src: '/media/projects/smart-gym-locker.png' },
  { label: 'Smart helmet', href: '#smart-helmet' },
  { label: 'BAJA powertrain', href: '#baja', src: '/media/projects/baja-roll-cage.jpg' },
]

/** The row of public repositories under the panels. */
export const repos = [
  {
    name: 'Modular-cost-effective-Tribometer',
    blurb: 'Open-source, modular, cost-effective pin-on-disc tribometer',
    href: 'https://github.com/satya-arunteja/Modular-cost-effective-Tribometer',
  },
  {
    name: 'Smart-Gym-Locker-ESP32-RFID',
    blurb: 'IoT-based secure locker: ESP32, RFID and ThingsBoard',
    href: 'https://github.com/satya-arunteja/Smart-Gym-Locker-ESP32-RFID',
  },
  {
    name: 'Tribometer HMI simulator',
    blurb: 'Interactive web-based simulation of the tribometer',
    href: 'https://satya-arunteja.github.io/Modular-cost-effective-Tribometer/',
  },
]
