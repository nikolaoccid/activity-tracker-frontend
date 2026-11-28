import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { MdClose } from 'react-icons/md';

import { ClearButton, Icon, Input, Wrapper } from './search-field.styles.ts';
import { useDebouncedSearch } from './use-debounced-search.ts';

interface SearchFieldProps {
  /** Called with the trimmed text 300 ms after typing stops, and at once with '' when the field is emptied or cleared. */
  onSearch: (query: string) => void;
  /** When it turns true the field empties itself (the caller already reset its own query). */
  clearSearch?: boolean;
}

/** The one search box: debounced, clearable with an X, and an empty field always means "no filter". */
export function SearchField({ onSearch, clearSearch = false }: SearchFieldProps) {
  const { t } = useTranslation();
  const { text, change, reset } = useDebouncedSearch(onSearch);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (clearSearch) reset();
  }, [clearSearch, reset]);

  const clear = () => {
    change('');
    input.current?.focus();
  };

  return (
    <Wrapper role="search">
      <Icon size={20} aria-hidden />
      <Input
        ref={input}
        type="search"
        value={text}
        placeholder={t('Search')}
        aria-label={t('Search')}
        onChange={(event) => change(event.target.value)}
      />
      {text && (
        <ClearButton type="button" aria-label={t('Clear search')} onClick={clear}>
          <MdClose size={20} aria-hidden />
        </ClearButton>
      )}
    </Wrapper>
  );
}
