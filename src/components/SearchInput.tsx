import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { useSearchParams } from 'react-router-dom';

export const SearchInput = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [input, setInput] = useState(searchParams.get('search') || '');

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const trimmedValue = input.trim();

    setSearchParams((prev: URLSearchParams) => {
      if (trimmedValue) {
        prev.set('search', trimmedValue);
      } else {
        prev.delete('search');
      }
      prev.set('page', String(1));
      return prev;
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={input}
        placeholder="Enter character name: "
        onChange={(event) => {
          setInput(event.target.value);
        }}
      />
    </form>
  );
};
