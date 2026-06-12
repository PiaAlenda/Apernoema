export const getProfileImage = (level: number): string => {
  const map: Record<number, string> = {
    1: '/perfil1.webp',
    2: '/Perfil2.webp',
    3: '/perfil3.webp',
    4: '/perfil4.webp',
  };
  return map[level] || '/perfil1.webp';
};
