import styled from '@emotion/styled';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MdClose, MdSearch } from 'react-icons/md';

import { buttonReset } from './button-reset.ts';
import { touchInput } from './touch.ts';

/** Quiet time after the last keystroke before the search runs. */
export const SEARCH_DEBOUNCE_MS = 300;

const Wrapper = styled.div`
  position: relative;
  flex: 1;
  max-width: 310px;
  margin-right: 10px;
  @media (max-width: 900px) {
    width: 100%;
    max-width: none;
    margin-right: 0;
  }
`;

const Input = styled.input`
  width: 100%;
  &[type='search'] {
    box-sizing: border-box; /* the reset stylesheet makes search inputs content-box */
  }
  padding-left: 36px;
  padding-right: 48px;
  border-radius: 15px;
  border-width: 0;
  font-family: Axiforma;
  font-style: normal;
  font-size: 16px;
  background-color: #f5f5f5;
  color: #253640;
  ${touchInput}
  &::-webkit-search-cancel-button {
    -webkit-appearance: none;
  }
`;

const Icon = styled(MdSearch)`
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #5f6b73;
  pointer-events: none;
`;

const ClearButton = styled.button`
  ${buttonReset}
  position: absolute;
  right: 0;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 100%;
  min-height: 44px;
  color: #253640;
  -webkit-text-fill-color: #253640;
`;

interface SearchFieldProps {
  /** Called with the trimmed text 300 ms after typing stops, and at once with '' when the field is emptied or cleared. */
  onSearch: (query: string) => void;
  /** When it turns true the field empties itself (the caller already reset its own query). */
  clearSearch?: boolean;
}

/** The one search box: debounced, clearable with an X, and an empty field always means "no filter". */
export function SearchField({ onSearch, clearSearch = false }: SearchFieldProps) {
  const { t } = useTranslation();
  const [text, setText] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const onSearchRef = useRef(onSearch);
  onSearchRef.current = onSearch;

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (clearSearch) {
      clearTimeout(timer.current);
      setText('');
    }
  }, [clearSearch]);

  const change = (value: string) => {
    setText(value);
    clearTimeout(timer.current);
    if (value.trim() === '') return onSearchRef.current('');
    timer.current = setTimeout(() => onSearchRef.current(value.trim()), SEARCH_DEBOUNCE_MS);
  };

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
