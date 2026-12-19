import React from "react";
import { whychoose } from "../data/WhyChooseData";
import WhyChooseCard from "./WhyChooseCard";
function WhyChoose() {
  return (
    <div>
      {whychoose.map((item) => {
        return <WhyChooseCard item={item} />;
      })}
    </div>
  );
}

export default WhyChoose;
