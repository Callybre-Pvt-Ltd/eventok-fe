import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { RECENT_SEARCHES_STORAGE_KEY } from '@/constants/catalog';
import { ROUTES } from '@/constants/routes';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { catalogService } from '@/services';
import { readStorage, writeStorage } from '@/utils/storefront/storage';

const PLACEHOLDERS = [
  'Birthday decoration',
  'Wedding decoration',
  'Photographer under 20k',
  'Baby shower setup',
  'Haldi decoration',
];
const PLACEHOLDER_MS = 3200;
const TYPING_PAUSE_MS = 160;
const MIN_TERM_LENGTH = 2;
const RECENT_KEPT = 5;
const POPULAR_SHOWN = 6;

export interface SearchOption {
  kind: 'recent' | 'category' | 'service' | 'search';
  id: string;
  label: string;
  to: string;
  /** The words to remember, when this option runs a search. */
  term?: string;
}

interface OptionGroup {
  key: string;
  titleKey?: string;
  options: SearchOption[];
}

const searchPath = (term: string) =>
  `${ROUTES.SHOP}?q=${encodeURIComponent(term)}`;

export function useHeaderSearch() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [term, setTermState] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [recent, setRecent] = useState(() =>
    readStorage<string[]>(RECENT_SEARCHES_STORAGE_KEY, []),
  );

  useEffect(() => {
    const id = window.setInterval(
      () => setPlaceholderIndex(prev => (prev + 1) % PLACEHOLDERS.length),
      PLACEHOLDER_MS,
    );
    return () => window.clearInterval(id);
  }, []);

  const typed = term.trim();
  const settled = useDebouncedValue(typed, TYPING_PAUSE_MS);
  const isTyping = typed.length >= MIN_TERM_LENGTH;

  const { data: suggestions } = useQuery({
    queryKey: ['storefront', 'suggest', settled.toLowerCase()],
    queryFn: () => catalogService.suggest(settled),
    enabled: isOpen && settled.length >= MIN_TERM_LENGTH,
    placeholderData: keepPreviousData,
    staleTime: 5 * 60_000,
  });

  const { data: categories } = useQuery({
    queryKey: ['storefront', 'categories'],
    queryFn: async () => (await catalogService.getCategories()).data ?? [],
    staleTime: 5 * 60_000,
  });

  const option = (
    data: Omit<SearchOption, 'id'> & { id: string },
  ): SearchOption => ({ ...data, id: `search-${data.kind}-${data.id}` });

  const groups: OptionGroup[] = (
    isTyping
      ? [
          {
            key: 'suggestions',
            options: [
              ...(suggestions ?? []).map(option),
              option({
                kind: 'search',
                id: 'all',
                label: t('storefront.searchFor', { term: typed }),
                to: searchPath(typed),
                term: typed,
              }),
            ],
          },
        ]
      : [
          {
            key: 'recent',
            titleKey: 'storefront.searchRecent',
            options: recent.map(item =>
              option({
                kind: 'recent',
                id: item,
                label: item,
                to: searchPath(item),
                term: item,
              }),
            ),
          },
          {
            key: 'popular',
            titleKey: 'storefront.searchPopular',
            options: [...(categories ?? [])]
              .sort((a, b) => b.serviceCount - a.serviceCount)
              .slice(0, POPULAR_SHOWN)
              .map(category =>
                option({
                  kind: 'category',
                  id: category.id,
                  label: category.name,
                  to: `/category/${category.slug}`,
                }),
              ),
          },
        ]
  ).filter(group => group.options.length > 0);

  const options = groups.flatMap(group => group.options);
  const active = options[activeIndex];

  const close = () => {
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const remember = (value: string) => {
    const next = [
      value,
      ...recent.filter(item => item.toLowerCase() !== value.toLowerCase()),
    ].slice(0, RECENT_KEPT);
    setRecent(next);
    writeStorage(RECENT_SEARCHES_STORAGE_KEY, next);
  };

  const choose = (chosen: SearchOption) => {
    if (chosen.term) remember(chosen.term);
    setTermState(chosen.term ?? '');
    close();
  };

  return {
    wrapRef,
    term,
    setTerm: (value: string) => {
      setTermState(value);
      setActiveIndex(-1);
      setIsOpen(true);
    },
    placeholder: PLACEHOLDERS[placeholderIndex],
    isOpen: isOpen && options.length > 0,
    open: () => setIsOpen(true),
    groups,
    activeId: active?.id,
    choose,
    submit: (event: FormEvent) => {
      event.preventDefault();
      if (typed) remember(typed);
      close();
      navigate(typed ? searchPath(typed) : ROUTES.SHOP);
    },
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const step = event.key === 'ArrowDown' ? 1 : -1;
        const count = options.length + 1;
        setIsOpen(true);
        // One past the end is "nothing chosen", back in the text box.
        setActiveIndex(((activeIndex + 1 + step + count) % count) - 1);
      } else if (event.key === 'Enter' && active) {
        event.preventDefault();
        choose(active);
        navigate(active.to);
      }
    },
    /** Pressing a suggestion must not close the list before the click lands. */
    keepFocus: (event: MouseEvent) => event.preventDefault(),
    onBlur: (event: FocusEvent) => {
      if (!wrapRef.current?.contains(event.relatedTarget)) close();
    },
  };
}
