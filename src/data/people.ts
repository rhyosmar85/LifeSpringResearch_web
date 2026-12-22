/** Leave `photo` empty to show initials instead. */
type Id = 'hector' | 'francisco' | 'yvette' | 'stephanie' | 'harold' | 'ledis' | 'beatriz' | 'jesus';

export const people: { id: Id; name: string; photo: string }[] = [
  { id: 'hector', name: 'Hector S. Rodriguez, MD', photo: '/team/hector.webp' },
  { id: 'francisco', name: 'Francisco Gonzalez-Abreu, MD', photo: '/team/francisco.webp' },
  { id: 'yvette', name: 'Yvette Rodriguez', photo: '/team/yvette.webp' },
  { id: 'stephanie', name: 'Stephanie Rodríguez, FNP-C', photo: '/team/stephanie.webp' },
  { id: 'harold', name: 'Harold Iparraguirre, FNP-C', photo: '/team/harold.webp' },
  { id: 'ledis', name: 'Ledis Merlos', photo: '/team/ledis.webp' },
  { id: 'beatriz', name: 'Beatriz Arias', photo: '/team/beatriz.webp' },
  { id: 'jesus', name: 'Jesús Arias', photo: '/team/jesus.webp' },
];
