

// import React from "react";

// export default function AboutWidget() {
//   const [tab, setTab] = React.useState("about");
//   const tabs = ["about", "experiences", "recommended"];

//   return (
//     <div className="bg-gray-800 rounded-xl p-6 shadow-lg transform transition-transform duration-500 hover:scale-105">
//       {/* Tabs */}
//       <div className="flex gap-4 mb-4">
//         {tabs.map((t) => (
//           <button
//             key={t}
//             onClick={() => setTab(t)}
//             className={`px-4 py-2 rounded transition-all duration-300 font-semibold ${
//               tab === t
//                 ? "bg-gray-600 shadow-inner scale-105"
//                 : "bg-gray-700 hover:bg-gray-600 hover:scale-105"
//             }`}
//           >
//             {t.charAt(0).toUpperCase() + t.slice(1)}
//           </button>
//         ))}
//       </div>

//       {/* Content */}
//       <div className="text-sm leading-6 max-h-48 overflow-y-auto text-white relative">
//         {tab === "about" && (
//           <p className="animate-fadeSlide">
//             I'm Backiyalakshmi, a passionate front-end developer with a strong interest in building interactive and user-friendly web applications. I specialize in React and Tailwind CSS, focusing on clean, responsive design and smooth user experiences. I enjoy learning new technologies, solving challenges, and turning ideas into real-world applications.
//           </p>
//         )}
//         {tab === "experiences" && (
//           <p className="animate-fadeSlide">
//             I have worked on multiple academic and internship projects involving UI design, component-based architecture, and state management in React. During these projects, I focused on creating reusable components, implementing dynamic features, and enhancing the overall user interface. I am comfortable collaborating in teams and following best coding practices.
//           </p>
//         )}
//         {tab === "recommended" && (
//           <p className="animate-fadeSlide">
//             I recommend using modern web development tools such as React, Tailwind CSS, and Git for version control. I also follow clean coding standards, responsive design principles, and animation best practices to make applications professional and engaging. These skills have helped me deliver projects that are both functional and visually appealing.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }


import React from "react";

export default function AboutWidget() {
  const [tab, setTab] = React.useState("about");
  const tabs = ["about", "experiences", "recommended"];

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 rounded-2xl p-6 shadow-2xl transform transition-transform duration-500 hover:scale-105 hover:rotate-[1deg]">
      
      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-full font-semibold text-white transition-all duration-300 ${
              tab === t
                ? "bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg scale-105"
                : "bg-gray-700 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:scale-105"
            }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="text-sm leading-6 max-h-52 overflow-y-auto text-gray-100 relative">
        {tab === "about" && (
          <p className="animate-fadeSlide">
            I'm Backiyalakshmi, a passionate front-end developer specializing in React and Tailwind CSS. I focus on building interactive, modern, and user-friendly web applications with smooth animations and responsive designs.
          </p>
        )}
        {tab === "experiences" && (
          <p className="animate-fadeSlide">
            Worked on multiple projects involving component-based UI, state management, and dynamic features. Experienced in creating reusable components and following professional coding standards.
          </p>
        )}
        {tab === "recommended" && (
          <p className="animate-fadeSlide">
            I recommend using modern frameworks like React, Tailwind CSS, and Git for efficient web development. Clean code, responsive design, and smooth animations are key to professional-looking projects.
          </p>
        )}
      </div>
    </div>
  );
}
