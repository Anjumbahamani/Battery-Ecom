// import React from "react";
// import b1 from "../assets/b1.jpg";
// import b2 from "../assets/b2.jpg";
// import b3 from "../assets/b3.jpg";
// import main from "../assets/main.png";

// const categories = [
//   {
//     id: 1,
//     name: "Car Battery",
//     image:b1,
//   },
//   {
//     id: 2,
//     name: "Inverter Battery",
//     image: b2,
//   },
//   {
//     id: 3,
//     name: "Inverters",
//     image:b3,
//   },
//   {
//     id: 4,
//     name: "UPS Batteries",
//     image: main,
//   },
//   {
//     id: 5,
//     name: "Golf Cart Batteries",
//     image: b1,
//   },
//   {
//     id: 6,
//     name: "Floor Cleaning Machine Batteries",
//     image: b2,
//   },
//   {
//     id: 7,
//     name: "Deep Cycle Batteries",
//     image: b3,
//   },
//   {
//     id: 8,
//     name: "Scissor Lift Batteries",
//     image: main,
//   }

// ];

// const ShopByCategory = () => {
//   return (
//     <section className="py-16 bg-white">
//       <div className="max-w-7xl mx-auto px-6 lg:px-8">

//         {/* Section Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-bold text-black">
//             Shop by <span className="text-primary">Category</span>
//           </h2>
//           <p className="text-gray-600 mt-3">
//             Explore our wide range of battery solutions.
//           </p>
//         </div>

//         {/* Category Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
//           {categories.map((category) => (
//             <div
//               key={category.id}
//               className="group bg-white border border-borderLight rounded-xl p-6 flex flex-col items-center justify-center text-center hover:shadow-md hover:border-primary transition duration-300 cursor-pointer"
//             >
//               <div className="w-20 h-20 flex items-center justify-center mb-4">
//                 <img
//                   src={category.image}
//                   alt={category.name}
//                   className="h-16 object-contain transition-transform duration-300 group-hover:scale-110"
//                 />
//               </div>

//               <h3 className="font-semibold text-black text-sm md:text-base group-hover:text-primary transition">
//                 {category.name}
//               </h3>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ShopByCategory;



import React from "react";
import {
  FaCar, FaTruck, FaBus, FaBatteryFull, FaChargingStation,
  FaIndustry, FaTools, FaBolt,
} from "react-icons/fa";
import { GiElectric, GiPowerGenerator } from "react-icons/gi";

const categories = [
  { id: 1,  name: "Car Battery",             icon: <FaCar /> },
  { id: 2,  name: "Inverter Battery",         icon: <FaBolt /> },
  { id: 3,  name: "Inverters",                icon: <FaChargingStation /> },
  { id: 4,  name: "UPS Batteries",            icon: <FaBatteryFull /> },
  { id: 5,  name: "Golf Cart Batteries",      icon: <FaBus /> },
  { id: 6,  name: "Floor Cleaning Batteries", icon: <FaTools /> },
  { id: 7,  name: "Deep Cycle Batteries",     icon: <GiElectric /> },
  { id: 9,  name: "Truck Batteries",          icon: <FaTruck /> },
  { id: 10, name: "Industrial Batteries",     icon: <FaIndustry /> },
  { id: 11, name: "Generator Batteries",      icon: <GiPowerGenerator /> },
];

const ShopByCategory = () => {
  return (
    <section className="py-12 md:py-16 bg-gray-50">

      <div className="text-center mb-8 md:mb-12 px-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          SHOP BY <span className="text-red-600">CATEGORY</span>
        </h2>
        <p className="text-gray-600 mt-3 text-base md:text-lg">
          Explore all battery categories across India
        </p>
      </div>

      <div className="w-full px-4 md:px-6">

        <div className="grid grid-cols-4 gap-4 md:hidden">
          {categories.map((category) => (
            <CategoryItem key={category.id} category={category} />
          ))}
        </div>

        <div className="hidden md:flex gap-4 lg:gap-6 justify-center flex-wrap lg:flex-nowrap lg:overflow-x-auto">
          {categories.map((category) => (
            <CategoryItem key={category.id} category={category} />
          ))}
        </div>

      </div>
    </section>
  );
};

const CategoryItem = ({ category }) => (
  <div className="group flex flex-col items-center gap-2 cursor-pointer w-24 md:w-24 lg:w-28">
    <div className="relative w-20 h-20 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden bg-white group-hover:bg-red-500 transition-colors duration-300">

      {/* Grey icon — starts centered, slides DOWN and out on hover */}
      <span
        className="absolute inset-0 flex items-center justify-center
                   text-3xl md:text-4xl lg:text-5xl text-red-600
                   transition-transform duration-300 ease-in-out
                   group-hover:translate-y-full"
      >
        {category.icon}
      </span>

      {/* White icon — starts above, slides DOWN into place on hover */}
      <span
        className="absolute inset-0 flex items-center justify-center
                   text-3xl md:text-4xl lg:text-5xl text-white
                   -translate-y-full
                   transition-transform duration-300 ease-in-out
                   group-hover:translate-y-0"
      >
        {category.icon}
      </span>

    </div>
    <p className="text-xs md:text-sm font-semibold text-gray-700 text-center leading-tight">
      {category.name}
    </p>
  </div>
);

export default ShopByCategory;