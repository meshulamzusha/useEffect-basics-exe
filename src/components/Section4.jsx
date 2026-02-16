import React, { useEffect, useState } from "react";

function Section4() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(id);
    };
  }, []);

  return <div>seconds: {seconds}</div>;
}

export default Section4;
