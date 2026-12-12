import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[], defaultId = 'home') {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActive = () => {
      const scrollY = window.scrollY;
      if (scrollY < 100) {
        setActiveId(defaultId);
        return;
      }

      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (viewportBottom >= docHeight - 40) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const anchor = scrollY + 140;
      let current = defaultId;
      for (const el of elements) {
        if (el.offsetTop <= anchor) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [sectionIds, defaultId]);

  return activeId;
}
