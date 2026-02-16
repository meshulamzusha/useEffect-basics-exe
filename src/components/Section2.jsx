import React, { useEffect, useState } from "react";

function Section2() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log(count);
  }, [count]);
  return (
    <div>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        + 1
      </button>
    </div>
  );
}

export default Section2;
