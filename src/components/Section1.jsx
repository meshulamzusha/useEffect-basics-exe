import React, { useEffect } from "react";

function Section1() {
  useEffect(() => {
    console.log("Mounted");
  }, []);
  return <div>Hello Operator</div>;
}

export default Section1;
