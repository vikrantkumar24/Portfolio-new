interface MockupProps {
  id: 'nitrrfie' | 'aeromed' | 'vacantdesk';
}

const MOCKUP_DATA: Record<
  MockupProps['id'],
  { src: string; alt: string; frameClass: string; aspectClass: string; imgClass: string; width: number; height: number }
> = {
  nitrrfie: {
    src: '/assets/opt/nitrrfie.jpg',
    alt: 'NIT Raipur Store official campus and alumni merchandise homepage (dark mode)',
    frameClass: 'border-obsidian/40 bg-[#0b0b0c]',
    aspectClass: 'aspect-[16/7.6]',
    imgClass: 'object-bottom',
    width: 1280,
    height: 642,
  },
  aeromed: {
    src: '/assets/opt/aeromed.jpg',
    alt: 'AeroMed Crew Health Overview dashboard with astronaut telemetry and 3D digital twins',
    frameClass: 'border-line bg-[#060a14]',
    aspectClass: 'aspect-[16/8.1]',
    imgClass: 'object-bottom',
    width: 1280,
    height: 688,
  },
  vacantdesk: {
    src: '/assets/opt/vacantdesk.jpg',
    alt: 'VacantDesk live classroom vacancy tracker showing open rooms at NIT Raipur',
    frameClass: 'border-line bg-[#f4efe4]',
    aspectClass: 'aspect-[16/8.1]',
    imgClass: 'object-top',
    width: 1280,
    height: 649,
  },
};

export function ProjectMockup({ id }: MockupProps) {
  const data = MOCKUP_DATA[id];
  return (
    <div className={`overflow-hidden rounded-2xl border ${data.frameClass}`}>
      <div className={`relative w-full overflow-hidden ${data.aspectClass}`}>
        <img
          src={data.src}
          alt={data.alt}
          width={data.width}
          height={data.height}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${data.imgClass}`}
        />
      </div>
    </div>
  );
}
