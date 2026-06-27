"use client";

import { useState } from "react";

export default function Button(props: any) {
  const [text, setText] = useState("Who am I?");
  function handleClick() {
    setText("I am  UI Package Button Component rendered in " + props.appName);
  }
  return (
    <>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={handleClick}
      >
        Click Me
      </button>
      <p>{text}</p>
    </>
  );
}
