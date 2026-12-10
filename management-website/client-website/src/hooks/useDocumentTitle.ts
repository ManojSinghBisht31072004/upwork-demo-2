import { useEffect } from 'react';

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | Popli Management Group` : 'Popli Management Group';
  }, [title]);
}
