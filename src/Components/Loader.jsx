import React from "react";
import { ClipLoader } from "react-spinners";

const Loader = () => {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <ClipLoader color="##43A047" size={50} />
    </div>
  );
};

export default Loader;
