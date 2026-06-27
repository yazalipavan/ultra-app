"use client";
import { useState, useEffect } from "react";

interface DebouncedInputProps {
  getData: (value: string, page?: number) => void;
  delay?: number;
  name?: string;
  placeholder?: string;
  query?: string;
  handleQueryChange?: (value: string) => void;
}

const DebouncedInput = (props: DebouncedInputProps) => {
  const { delay, name, placeholder, getData, query, handleQueryChange } = props;

  useEffect(() => {
    const handler = setTimeout(() => {
      props.getData(query || "", 1);
    }, delay || 500);

    return () => {
      clearTimeout(handler);
    };
  }, [query]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1 rem",
        width: "50%",
      }}
    >
      <label htmlFor={name}>{name}</label>
      <input
        type="text"
        name={name}
        placeholder={placeholder}
        value={query}
        onChange={(e) => handleQueryChange && handleQueryChange(e.target.value)}
      />
    </div>
  );
};

export default DebouncedInput;
