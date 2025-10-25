import React from "react";
import AboutWidget from "./components/AboutWidget";
import GalleryWidget from "./components/GalleryWidget";

function App() {
  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* LEFT EMPTY */}
      <div className="w-1/2 hidden md:block"></div>

      {/* RIGHT CONTENT */}
      <div className="w-full md:w-1/2 p-6 flex flex-col gap-6">
        <AboutWidget />
        <GalleryWidget />
      </div>
    </div>
  );
}

export default App;


