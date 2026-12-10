type PcbView = {
  file: string;
  caption: string;
};

type PcbDesign = {
  slug: string;
  title: string;
  views: [PcbView, ...PcbView[]];
};

export const pcbDesigns: PcbDesign[] = [
  {
    slug: 'stm32-valve-controller',
    title: 'STM32 Valve Controller',
    views: [
      { file: '3d-view.webp', caption: '3D view' },
      { file: 'layout.webp', caption: 'PCB layout' },
      { file: 'schematic.webp', caption: 'Schematic' },
    ],
  },
  {
    slug: 'esp32-s3-telemetry-expansion',
    title: 'DB v1: ESP32-S3 Telemetry Expansion Board',
    views: [
      { file: 'layout.webp', caption: 'PCB layout' },
      { file: 'schematic.webp', caption: 'Schematic' },
    ],
  },
  {
    slug: 'microsd-expansion',
    title: 'Exp brd v1: microSD Expansion Board',
    views: [
      { file: 'fabricated-panel.webp', caption: 'Fabricated panel with DB v1 and Exp brd v1' },
      { file: '3d-top.webp', caption: '3D top view' },
      { file: '3d-bottom.webp', caption: '3D bottom view' },
      { file: 'layout.webp', caption: 'PCB layout' },
      { file: 'schematic.webp', caption: 'Schematic' },
    ],
  },
  {
    slug: 'wifi-halow-telemetry',
    title: 'Wi-Fi HaLow Telemetry Board',
    views: [
      { file: '3d-view.webp', caption: '3D view' },
      { file: 'layout.webp', caption: 'PCB layout' },
      { file: 'schematic.webp', caption: 'Schematic' },
    ],
  },
  {
    slug: '6s-lipo-bms',
    title: '6S LiPo BMS',
    views: [
      { file: 'assembled.webp', caption: 'Assembled board' },
      { file: 'bare-board.webp', caption: 'Bare board' },
      { file: '3d-view.webp', caption: '3D view' },
      { file: 'layout.webp', caption: 'PCB layout' },
      { file: 'schematic.webp', caption: 'Schematic' },
      { file: 'bare-prototype.webp', caption: 'Bare prototype board' },
      { file: 'assembled-prototype.webp', caption: 'Populated prototype board' },
    ],
  },
  {
    slug: 'dual-power-stage',
    title: 'Op-amp Controlled Dual Power Stage',
    views: [
      { file: 'layout.webp', caption: 'PCB layout' },
      { file: 'schematic.webp', caption: 'Schematic' },
    ],
  },
  {
    slug: 'sap-1',
    title: 'SAP-1 8-bit Computer',
    views: [
      { file: 'assembled.webp', caption: 'Assembled system with all modules connected' },
      { file: 'clock-pulse-layout.webp', caption: 'Clock pulse layout' },
      { file: 'clock-pulse-fabricated.webp', caption: 'Clock pulse fabricated module' },
      { file: 'program-counter-mar-layout.webp', caption: 'Program counter and MAR layout' },
      { file: 'program-counter-mar-fabricated.webp', caption: 'Program counter and MAR fabricated module' },
      { file: 'input-address-layout.webp', caption: 'Input unit and address selector layout' },
      { file: 'input-address-fabricated.webp', caption: 'Input unit and address selector fabricated module' },
      { file: 'ram-layout.webp', caption: 'RAM layout' },
      { file: 'ram-fabricated.webp', caption: 'RAM fabricated module' },
      { file: 'accumulator-layout.webp', caption: 'Accumulator layout' },
      { file: 'accumulator-fabricated.webp', caption: 'Accumulator fabricated module' },
      { file: 'b-register-layout.webp', caption: 'B register layout' },
      { file: 'b-register-fabricated.webp', caption: 'B register fabricated module' },
      { file: 'instruction-register-layout.webp', caption: 'Instruction register layout' },
      { file: 'instruction-register-fabricated.webp', caption: 'Instruction register fabricated module' },
      { file: 'output-register-layout.webp', caption: 'Output register layout' },
      { file: 'output-register-fabricated.webp', caption: 'Output register fabricated module' },
      { file: 'controller-sequencer-layout.webp', caption: 'Controller sequencer layout' },
      { file: 'controller-sequencer-fabricated.webp', caption: 'Controller sequencer fabricated module' },
      { file: 'alu-layout.webp', caption: 'ALU layout' },
      { file: 'alu-fabricated.webp', caption: 'ALU fabricated module' },
    ],
  },
  {
    slug: 'team-avijatrik-safety',
    title: 'Team Avijatrik: Safety System',
    views: [
      { file: 'fabricated.webp', caption: 'Fabricated board' },
    ],
  },
  {
    slug: 'project-altair',
    title: 'Project Altair: Rover PCBs',
    views: [
      { file: 'power-safety-fabricated.webp', caption: 'Power distribution and safety board, fabricated' },
      { file: 'power-safety-layout.webp', caption: 'Power distribution and safety board layout' },
      { file: 'power-safety-schematic.webp', caption: 'Power distribution and safety board schematic' },
      { file: 'arm-layout.webp', caption: 'Arm control board layout' },
      { file: 'arm-schematic.webp', caption: 'Arm control board schematic' },
      { file: 'collection-layout.webp', caption: 'Collection module layout' },
      { file: 'collection-schematic.webp', caption: 'Collection module schematic' },
      { file: 'wheel-layout.webp', caption: 'Wheel system layout' },
    ],
  },
  {
    slug: 'xt60-power-distribution',
    title: 'XT60 Power Distribution Board',
    views: [
      { file: 'layout.webp', caption: 'PCB layout' },
      { file: 'schematic.webp', caption: 'Schematic' },
    ],
  },
  {
    slug: 'arduino-mega-breakout',
    title: 'Arduino Mega Breakout Shield',
    views: [
      { file: 'layout.webp', caption: 'PCB layout' },
      { file: 'schematic.webp', caption: 'Schematic' },
    ],
  },
  {
    slug: 'dual-hx711-interface',
    title: 'Dual HX711 Load-Cell Interface Board',
    views: [
      { file: 'layout.webp', caption: 'PCB layout' },
      { file: 'schematic.webp', caption: 'Schematic' },
    ],
  },
  {
    slug: 'motor-controller',
    title: 'Motor Controller',
    views: [
      { file: '3d-top.webp', caption: '3D top view' },
      { file: '3d-bottom.webp', caption: '3D bottom view' },
      { file: 'top-layer.webp', caption: 'Top copper layer' },
      { file: 'bottom-layer.webp', caption: 'Bottom copper layer' },
      { file: 'schematic.webp', caption: 'Schematic' },
    ],
  },
];
