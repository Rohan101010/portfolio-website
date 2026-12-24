// The home page Timeline: every piece of work, newest first, one frameless hero image each.
// Clicking an Entry opens its Detail view. Everything stays high level on purpose: the images and Case Studies do the
// talking. Role, skills and stack are each one short line, in the same order everywhere; a stack lists languages and
// platforms first, then the main frameworks or services, then tools. Dates, roles and stacks come from the Résumé.
// Bubbles is the flagship, so it carries the full Motivation; the others get one light line. Blowfish was a
// hackathon, so it has no role, skills or stack.

export type Media = {
  src: string; // image, or an animated clip when `clip` is set
  w: number; // pixel size, for the aspect ratio
  h: number;
  alt: string;
  clip?: boolean; // animated WebP, swapped for a still under reduced motion
  still?: string; // the still for a clip
  cap?: string; // caption; its first sentence is set in bold
  board?: boolean; // a full design-show board, shown at full width
};

export type Entry = {
  id: string;
  date: string; // month and year, shown under the name while the Entry is near the middle of the screen
  title: string;
  sub?: string; // shown after the title on the Timeline (roles, for Experience)
  lines: string[]; // under the title in the Detail view
  motivation?: string;
  link?: { href: string; label: string; kind: 'case-study' | 'video' };
  docs?: string; // the team's full project documentation
  role?: string;
  skills?: string[];
  stack?: string;
  note?: string; // a line above the extra media
  credit?: { text: string; href: string }; // inspiration credit, the last line of the Detail view
  media: [Media, ...Media[]]; // the first is the hero
  // After Mike: heroes share one scale, so smaller things are drawn smaller, and the gap after an Entry is a
  // multiple of the base gap (tight within a group, wide between groups). Both default to 1.
  scale?: number;
  gap?: number;
  // A clip that fades in over the hero on the Timeline while the mouse is over it, from its first frame.
  hover?: string;
};

export const timeline: Entry[] = [
  {
    id: 'bubbles',
    scale: 1,
    gap: 0.6,
    hover: '/images/bubble/wave-happy.webp',
    date: 'Nov 2026',
    title: 'Bubbles',
    lines: ['Expressive companion robot', 'Imperial IDE, team of 3'],
    motivation:
      'Inspired by human–robot interaction. Making a robot better at its job doesn’t make it better to live with, especially once it’s part of someone’s everyday life. People don’t care most about efficiency, so we set out to explore which emotions a robot can draw out of a person.',
    link: { href: '/work/bubble/', label: 'Read the case study', kind: 'case-study' },
    docs: 'https://github.com/YuyingChen-Design/Bubble-project-documentation-G7',
    role: 'Mechanical design and iteration · Embedded control · Motion choreography · System integration',
    skills: ['Industrial design', 'Character and motion design', 'ML integration with computer vision', 'Mechanism design'],
    stack: 'C++ · Python · Arduino · MediaPipe · Processing',
    credit: { text: 'Inspired by Sesame, the open-source robot by Dorian Todd', href: 'https://github.com/dorianborian/sesame-robot' },
    note: 'How it decides: camera → computer vision → ML models → servos. The same wave gets two different replies.',
    media: [
      { src: '/images/home/bubble-crop.webp', w: 1439, h: 1028, alt: 'Bubbles, the faceless four-legged companion robot' },
      {
        src: '/images/bubble/wave-happy.webp', still: '/images/bubble/render.webp', clip: true, w: 1, h: 1,
        alt: 'Bubbles doing a happy kick and a quick wave',
        cap: 'Happy. The camera sees you wave while smiling → a happy kick and a quick wave back.',
      },
      {
        src: '/images/bubble/wave-sad.webp', still: '/images/bubble/render.webp', clip: true, w: 1, h: 1,
        alt: 'Bubbles lowering its head, then one slow wave',
        cap: 'Sad. You wave without smiling → it lowers its head and gives one slow, reluctant wave.',
      },
    ],
  },
  {
    id: 'blowfish',
    scale: 0.7,
    gap: 1,
    date: 'Nov 2026',
    title: 'Blowfish',
    lines: ['AR X-ray vision with an AI tutor', 'Imperial AI Hack, team of 3'],
    motivation:
      'My biggest use of AI is as a tutor that meets you exactly where you are, so why not make it visual? Point it at an object, see how its parts work and connect, and ask about any of them.',
    link: { href: 'https://www.youtube.com/watch?v=VLDN8DL5tLM', label: 'Watch the demo', kind: 'video' },
    media: [{ src: '/images/blowfish.webp', w: 1280, h: 720, alt: 'Blowfish, a laptop exploded into 3D parts over the live camera view' }],
  },
  {
    id: 'nudge',
    scale: 0.9,
    gap: 1.5,
    date: 'Sep 2026',
    title: 'Nudge',
    lines: ['Haptic navigation for cyclists', 'Imperial IDE, team of 2'],
    motivation: 'Turn-by-turn directions you feel, so your eyes stay on the road and your ears on traffic. Built for cyclists, and for anyone who navigates without looking at a screen.',
    link: { href: '/work/nudge/', label: 'Read the case study', kind: 'case-study' },
    role: 'Embedded firmware · Haptic electronics · Mechanical design · User testing',
    skills: ['Product design', 'Haptic interaction design', 'App UI design', 'Embedded systems', 'User testing'],
    stack: 'C · ESP32 · Bluetooth · Fusion 360',
    media: [
      { src: '/images/home/nudge.webp', w: 2400, h: 1148, alt: 'A cyclist riding with Nudge clipped to the back of their waistband, beside the Nudge clip itself' },
      {
        src: '/images/home/nudge-testing.webp', w: 2391, h: 1691, board: true,
        alt: 'Prototyping, iterating and testing: a wired breadboard test, sketches and early prints, and two prototypes clipped to jeans',
      },
      {
        src: '/images/home/nudge-how-to-use.webp', w: 2391, h: 1691, board: true,
        alt: 'How to use: clip on, connect the app and set haptics, start cycling; the buzz patterns for each turn; materials and dimensions',
      },
    ],
  },
  {
    id: 'brl',
    scale: 0.8,
    gap: 0.8,
    date: 'Jun 2025',
    title: 'Bristol Robotics Laboratory',
    sub: 'Control Research Intern',
    lines: ['Control Research Intern', 'Assistive exosuit'],
    motivation: 'Smoother assistance for the person wearing it.',
    role: 'Actuator modelling · Control system design · Validation',
    skills: ['System identification', 'Control design', 'User-led requirements'],
    stack: 'MATLAB · Simulink',
    media: [{ src: '/images/brl.webp', w: 1376, h: 815, alt: 'A person walking in an exosuit' }],
  },
  {
    id: 'dynisma',
    scale: 0.75,
    gap: 0.8,
    date: 'May 2025',
    title: 'Dynisma',
    sub: 'Safety System Design Intern',
    lines: ['Safety System Design Intern', 'Motion simulator safety monitor'],
    motivation: 'Keeping people safe around a motion simulator.',
    role: 'Safety system design · Computer vision · User research',
    skills: ['Computer vision', 'Real-time tracking', 'User research'],
    stack: 'Python · YOLOv8 · ByteTrack',
    media: [{ src: '/images/dynisma.webp', w: 1216, h: 880, alt: 'Bird’s-eye camera view with a tracked person and a danger zone' }],
  },
  {
    id: 'solar',
    scale: 0.85,
    date: 'May 2025',
    title: 'Deployable Rooftop Solar',
    lines: ['Technical Analysis Lead', 'University of Bristol'],
    motivation: 'More power from a car roof, folded away when the wind picks up.',
    role: 'Technical lead · Mechanism modelling · Supervisory control',
    skills: ['Mechanism design', 'Gearbox sizing', 'Safety controls'],
    stack: 'Python · Arduino · Fusion 360',
    media: [{ src: '/images/home/solar.webp', w: 2000, h: 1500, alt: 'CAD renders of the solar linkage, open and folded' }],
  },
];
