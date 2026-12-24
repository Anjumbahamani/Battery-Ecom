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
  FaCar, FaTruck, FaBatteryFull,
  FaIndustry, FaTools, FaTractor, FaDesktop, FaMotorcycle,
} from "react-icons/fa";
import { GiPowerGenerator, GiSolarPower } from "react-icons/gi";

const InverterIllustration = () => (
  <svg viewBox="0 0 96 96" className="h-[72%] w-[72%]" aria-hidden="true">
    <rect x="13" y="23" width="70" height="49" rx="7" fill="none" stroke="currentColor" strokeWidth="6" />
    <rect x="21" y="31" width="54" height="14" rx="3" fill="currentColor" opacity=".14" />
    <path d="M29 58h9l5-10 8 15 6-11h10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="70" cy="58" r="3" fill="currentColor" />
  </svg>
);

const InverterBatteryComboIllustration = () => (
  <svg viewBox="0 0 96 96" className="h-[80%] w-[80%]" aria-hidden="true">
    {/* Inverter unit */}
    <rect x="14" y="6" width="68" height="34" rx="7" fill="currentColor" />
    <rect x="14" y="21" width="68" height="2.5" style={{ fill: "var(--cut)" }} opacity=".85" />
    <rect x="34" y="10" width="28" height="8" rx="1.5" style={{ fill: "var(--cut)" }} />
    <circle cx="71" cy="31" r="3" style={{ fill: "var(--cut)" }} />
    <rect x="20" y="40" width="12" height="5" rx="2" fill="currentColor" />
    <rect x="64" y="40" width="12" height="5" rx="2" fill="currentColor" />
    {/* Battery */}
    <rect x="20" y="52" width="10" height="6" rx="1.5" fill="currentColor" />
    <rect x="66" y="52" width="10" height="6" rx="1.5" fill="currentColor" />
    <rect x="12" y="57" width="72" height="6" rx="3" fill="currentColor" />
    <rect x="16" y="65" width="64" height="26" rx="3" fill="currentColor" opacity=".85" />
    {/* Polarity marks */}
    <path d="M22 71h9" style={{ stroke: "var(--cut)" }} strokeWidth="3" strokeLinecap="round" />
    <path d="M65 71h9m-4.500-4.500v9" style={{ stroke: "var(--cut)" }} strokeWidth="3" strokeLinecap="round" />
    <path d="M48 73v12m-6-6h12" style={{ stroke: "var(--cut)" }} strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const RickshawIllustration = () => (
  <svg viewBox="78 70 480 335" className="h-[88%] w-[88%]" aria-hidden="true">
    <g fill="currentColor">
      {/* Roof */}
      <path d="M190 120C195 100 215 86 240 83L505 80C535 81 548 92 546 104C544 114 530 119 520 119H232Z" />
      {/* Curved front pillar + nose */}
      <path d="M193 119H232C204 150 178 192 166 230C172 270 182 300 200 322V350H175C150 330 135 300 128 285C112 282 104 272 105 258C106 246 114 240 124 236C140 200 168 150 193 119Z" />
      {/* Floor */}
      <rect x="185" y="322" width="300" height="28" rx="10" />
      {/* Rear pillar + rear cap */}
      <rect x="520" y="118" width="15" height="216" />
      <rect x="520" y="290" width="26" height="46" rx="8" />
      {/* Centre pillar */}
      <rect x="314" y="118" width="16" height="146" />
      {/* Rear seat back + cushion */}
      <path d="M470 280V215Q470 192 492 190Q510 192 520 205V280Z" />
      <path d="M416 304C414 272 430 256 455 256H520V286H440L428 304Z" />
      {/* Driver seat, engine box and gear lever */}
      <rect x="262" y="255" width="73" height="34" rx="12" />
      <rect x="262" y="275" width="93" height="52" />
      <rect x="346" y="244" width="12" height="38" rx="5" transform="rotate(14 352 263)" />
      {/* Handlebar stem + knob */}
      <path d="M166 222L205 226" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="213" cy="218" rx="9" ry="15" />
    </g>
    {/* Wheels: tyre with gap to body, white rim, black hub */}
    <g>
      <circle cx="130" cy="350" r="45" fill="currentColor" strokeWidth="8" style={{ stroke: "var(--cut)" }} />
      <circle cx="130" cy="350" r="23" style={{ fill: "var(--cut)" }} />
      <circle cx="130" cy="350" r="10" fill="currentColor" />
      <circle cx="472" cy="352" r="45" fill="currentColor" strokeWidth="8" style={{ stroke: "var(--cut)" }} />
      <circle cx="472" cy="352" r="23" style={{ fill: "var(--cut)" }} />
      <circle cx="472" cy="352" r="10" fill="currentColor" />
    </g>
  </svg>
);

const ElectricVehicleIllustration = () => (
  <svg viewBox="0 0 96 96" className="h-[78%] w-[82%]" aria-hidden="true">
    <path d="M12 61V46l8-8h47l11 8v15H12z" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
    <path d="M25 38V19c0-4 3-7 7-7h27c4 0 7 3 7 7v19" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
    <path d="M31 19h29v16H31z" fill="currentColor" opacity=".16" />
    <path d="M41 23v6m-3-3h6m11 1h5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M48 30l-7 11h6l-3 10 11-14h-6l3-7z" fill="currentColor" />
    <path d="M20 46h16m5 0h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity=".75" />
    <circle cx="27" cy="63" r="9" fill="none" stroke="currentColor" strokeWidth="5" />
    <circle cx="66" cy="63" r="9" fill="none" stroke="currentColor" strokeWidth="5" />
    <path d="M78 49h5a5 5 0 0 1 5 5v4m-4-1 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EVChargingIllustration = () => (
  <svg viewBox="138 185 610 330" className="h-[90%] w-[90%]" aria-hidden="true">
    {/* Battery outline, cap, bolt and 3 charge bars */}
    <rect x="153" y="275" width="96" height="204" rx="11" fill="none" stroke="currentColor" strokeWidth="9" />
    <rect x="181" y="259" width="40" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="7" />
    <path d="M213 296L185 333h13l-8 22 29-37h-14z" fill="currentColor" />
    <rect x="167" y="368" width="66" height="26" fill="currentColor" />
    <rect x="167" y="402" width="66" height="26" fill="currentColor" />
    <rect x="167" y="437" width="66" height="26" fill="currentColor" />
    {/* Charging cable */}
    <path d="M250 377h22q13 0 20-11 8-14 28-14h27" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    {/* Car: wing mirrors */}
    <ellipse cx="358" cy="277" rx="17" ry="14" fill="currentColor" />
    <ellipse cx="717" cy="277" rx="17" ry="14" fill="currentColor" />
    <path d="M368 282L398 290v12l-28-8zM707 282L677 290v12l28-8z" fill="currentColor" />
    {/* Car: body */}
    <path d="M398 292C410 245 425 215 450 205C510 195 570 195 628 205C653 215 668 245 680 292C725 305 735 340 735 385V490q0 10-10 10H672q-10 0-10-10V470H413V490q0 10-10 10H350q-10 0-10-10V385C340 340 352 305 398 292Z" fill="currentColor" />
    {/* Windshield */}
    <path d="M401 293C414 258 428 236 451 224C512 214 566 214 627 224C650 236 664 258 678 293C620 289 460 289 401 293Z" style={{ fill: "var(--cut)" }} />
    {/* Headlights (right one mirrored) */}
    <g style={{ fill: "var(--cut)" }}>
      <path d="M365 348L428 360Q440 363 438 377Q437 385 429 385L371 382Q361 380 361 370V352Q361 347 365 348Z" />
      <path d="M365 348L428 360Q440 363 438 377Q437 385 429 385L371 382Q361 380 361 370V352Q361 347 365 348Z" transform="translate(1076 0) scale(-1 1)" />
      <rect x="478" y="425" width="116" height="25" rx="12" />
    </g>
  </svg>
);

const GensetIllustration = () => (
  <svg viewBox="77 110 830 545" className="h-[82%] w-[82%]" aria-hidden="true">
    {/* Left exhaust pipe + muffler + legs */}
    <rect x="77" y="187" width="104" height="35" fill="currentColor" />
    <rect x="184" y="177" width="197" height="55" fill="currentColor" />
    <rect x="207" y="230" width="13" height="28" fill="currentColor" />
    <rect x="339" y="230" width="13" height="28" fill="currentColor" />
    {/* Small elbow */}
    <path d="M388 180Q436 180 436 230V257H388Z" fill="currentColor" />
    <rect x="388" y="229" width="48" height="4" style={{ fill: "var(--cut)" }} />
    {/* Right big elbow + slanted vent + base */}
    <path d="M732 231C732 160 780 117 845 117V231Z" fill="currentColor" />
    <path d="M853 117H903L880 228H853Z" fill="currentColor" />
    <rect x="732" y="237" width="113" height="16" fill="currentColor" />
    {/* Main body + skid base */}
    <rect x="77" y="260" width="765" height="335" fill="currentColor" />
    <rect x="87" y="602" width="746" height="45" fill="currentColor" />
    {/* Access door */}
    <rect x="131" y="324" width="278" height="214" fill="none" style={{ stroke: "var(--cut)" }} strokeWidth="9" />
    <rect x="115" y="346" width="12" height="25" style={{ fill: "var(--cut)" }} />
    <rect x="115" y="491" width="12" height="26" style={{ fill: "var(--cut)" }} />
    <rect x="386" y="418" width="11" height="27" style={{ fill: "var(--cut)" }} />
    <g style={{ fill: "var(--cut)" }}>
      <rect x="162" y="422" width="102" height="6" />
      <rect x="162" y="440" width="102" height="6" />
      <rect x="162" y="459" width="102" height="6" />
      <rect x="162" y="477" width="102" height="6" />
      <rect x="162" y="495" width="102" height="6" />
      <rect x="162" y="513" width="102" height="6" />
    </g>
    {/* Control panel with three gauges */}
    <rect x="533" y="279" width="181" height="131" fill="none" style={{ stroke: "var(--cut)" }} strokeWidth="6" />
    <g style={{ fill: "var(--cut)" }}>
      <rect x="555" y="296" width="38" height="30" />
      <rect x="604" y="296" width="39" height="30" />
      <rect x="654" y="296" width="39" height="30" />
    </g>
    <g fill="currentColor">
      <path d="M562 322a12 12 0 0 1 24 0z" />
      <path d="M611.500 322a12 12 0 0 1 24 0z" />
      <path d="M661.500 322a12 12 0 0 1 24 0z" />
    </g>
    {/* Lower compartment with handle */}
    <rect x="524" y="435" width="198" height="113" fill="none" style={{ stroke: "var(--cut)" }} strokeWidth="6" />
    <rect x="608" y="447" width="38" height="14" style={{ fill: "var(--cut)" }} />
  </svg>
);

const BatteryIllustration = () => (
  <svg viewBox="145 90 630 530" className="h-[80%] w-[80%]" aria-hidden="true">
    {/* Carry handle */}
    <path d="M345 142V108q0-6 6-6h216q6 0 6 6v34" fill="none" stroke="currentColor" strokeWidth="13" />
    {/* Raised centre block */}
    <path d="M320 150H602l10 40H310z" fill="currentColor" />
    {/* Terminal posts */}
    <path d="M222 128h32l4 22h16v20H205v-20h13z" fill="currentColor" />
    <path d="M667 128h32l4 22h19v20H648v-20h15z" fill="currentColor" />
    {/* Lid bar */}
    <rect x="152" y="188" width="613" height="48" rx="6" fill="currentColor" />
    {/* Body */}
    <path d="M167 250H750V585l18 27H150l17-27z" fill="currentColor" />
    {/* Negative terminal */}
    <circle cx="255" cy="345" r="60" style={{ fill: "var(--cut)" }} />
    <rect x="220" y="334" width="72" height="23" fill="currentColor" />
    {/* Positive terminal */}
    <circle cx="661" cy="345" r="60" style={{ fill: "var(--cut)" }} />
    <rect x="626" y="334" width="71" height="23" fill="currentColor" />
    <rect x="650" y="310" width="23" height="72" fill="currentColor" />
    {/* Lightning bolt */}
    <path d="M498 272L370 470l70-15-42 130 144-200-72 20z" style={{ fill: "var(--cut)" }} />
  </svg>
);

const SolarHomeIllustration = () => (
  <svg viewBox="130 305 540 215" className="h-[84%] w-[84%]" aria-hidden="true">
    {/* Six solar panels */}
    <g fill="currentColor" strokeWidth="8" strokeLinejoin="round" style={{ stroke: "var(--cut)" }}>
      <path d="M283 328 L365 328 L332 376 L250 376Z" /><path d="M373 328 L462 328 L430 376 L342 376Z" /><path d="M240 392 L322 392 L289 435 L207 435Z" /><path d="M330 392 L410 392 L377 435 L297 435Z" /><path d="M182 450 L262 450 L220 503 L150 503Z" /><path d="M272 450 L352 450 L310 503 L228 503Z" />
    </g>
    {/* Roof */}
    <path d="M322 503L484 322H500L660 503H588L492 395L405 503Z" fill="currentColor" strokeWidth="8" strokeLinejoin="round" style={{ stroke: "var(--cut)" }} />
    {/* Window */}
    <g fill="currentColor">
      <rect x="458" y="438" width="26" height="26" rx="4" />
      <rect x="489" y="438" width="26" height="26" rx="4" />
      <rect x="458" y="469" width="26" height="26" rx="4" />
      <rect x="489" y="469" width="26" height="26" rx="4" />
    </g>
  </svg>
);

const SolarBatteryIllustration = () => (
  <svg viewBox="0 0 96 96" className="h-[80%] w-[80%]" aria-hidden="true">
    {/* Sun */}
    <circle cx="78" cy="20" r="9" fill="currentColor" />
    <path d="M88.9 18.2 L94.0 20.0 L88.9 21.8Z M88.3 23.9 L91.9 28.0 L86.5 26.9Z M84.9 28.5 L86.0 33.9 L81.9 30.3Z M79.8 30.9 L78.0 36.0 L76.2 30.9Z M74.1 30.3 L70.0 33.9 L71.1 28.5Z M69.5 26.9 L64.1 28.0 L67.7 23.9Z M67.1 21.8 L62.0 20.0 L67.1 18.2Z M67.7 16.1 L64.1 12.0 L69.5 13.1Z M71.1 11.5 L70.0 6.1 L74.1 9.7Z M76.2 9.1 L78.0 4.0 L79.8 9.1Z M81.9 9.7 L86.0 6.1 L84.9 11.5Z M86.5 13.1 L91.9 12.0 L88.3 16.1Z" fill="currentColor" />
    {/* Panel */}
    <path d="M8 34 L62 26 L74 62 L16 72Z" fill="currentColor" strokeLinejoin="round" />
    {/* 6 boxes (3 x 2) */}
    <path d="M11.3 36.4 L24.0 34.5 L27.2 47.6 L14.2 49.7Z M29.4 33.7 L42.1 31.8 L45.7 44.7 L32.8 46.8Z M47.5 31.0 L60.2 29.1 L64.3 41.7 L51.3 43.8Z M15.4 55.4 L28.6 53.3 L31.7 66.4 L18.3 68.7Z M34.2 52.3 L47.3 50.2 L51.0 63.1 L37.5 65.4Z M52.9 49.3 L66.1 47.2 L70.2 59.8 L56.8 62.1Z" style={{ fill: "var(--cut)" }} />
    {/* Stand */}
    <path d="M44 68v18m-12 0h24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const ChargerIllustration = () => (
  <svg viewBox="0 0 96 96" className="h-[78%] w-[78%]" aria-hidden="true">
    <rect x="8" y="28" width="43" height="39" rx="5" fill="none" stroke="currentColor" strokeWidth="5" />
    <rect x="15" y="34" width="28" height="12" rx="2" fill="currentColor" opacity=".16" />
    <path d="M19 54h7m-3.5-3.5v7m9-7h6m-6 5h6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <circle cx="40" cy="61" r="3" fill="currentColor" />
    <path d="M18 67v8c0 8 7 11 17 11h29c9 0 13-6 13-14V34m-25 33v5c0 8 5 14 13 14h10c7 0 11-5 11-13V49" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M68 8l-8 17h7l-4 12 13-19h-8l5-10zM85 22l-7 14h6l-4 11 12-16h-7l4-9z" fill="currentColor" />
    <path d="M65 11l-5 13h5m8-11-7 13h6m17-2-5 12h5m6-10-6 12h5" style={{ stroke: "var(--cut)" }} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const categories = [
  { id: 1,  name: "Car Batteries", icon: <FaCar /> },
  { id: 2,  name: "Two-Wheeler Batteries", icon: <FaMotorcycle /> },
  { id: 3,  name: "Truck Batteries", icon: <FaTruck /> },
  { id: 4,  name: "Industry Batteries", icon: <FaIndustry /> },
  { id: 5,  name: "Genset Batteries", icon: <GensetIllustration /> },
  { id: 6,  name: "Tractor Batteries", icon: <FaTractor /> },
  { id: 7,  name: "Inverter Batteries", icon: <BatteryIllustration /> },
  { id: 8,  name: "Inverter Batteries and combo", icon: <InverterBatteryComboIllustration/> },
  { id: 9,  name: "EV batteries ", icon: <EVChargingIllustration/> },
  { id: 10, name: "Solar Batteries", icon: <SolarBatteryIllustration /> },
  { id: 11, name: "Solar System", icon: <SolarHomeIllustration /> },
  { id: 12, name: "Auto Rickshaw Batteries", icon: <RickshawIllustration /> },
  { id: 13, name: "Battery Chargers & Accessories", icon: <ChargerIllustration /> },
];

const ShopByCategory = () => {
  return (
    <section className="py-12 md:py-16 bg-gray-50">

      <div className="text-center mb-8 md:mb-12 px-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          SHOP BY <span className="text-primary">CATEGORY</span>
        </h2>
        <p className="text-gray-600 mt-3 text-base md:text-lg">
          Explore all battery categories across India
        </p>
      </div>

      <div className="w-full px-5 md:px-6">

        <div className="grid grid-cols-3 gap-x-3 gap-y-7 md:hidden justify-items-center">
          {categories.map((category) => (
            <CategoryItem key={category.id} category={category} />
          ))}
        </div>

        <div className="hidden md:grid lg:hidden grid-cols-6 gap-x-3 gap-y-2 justify-items-center">
          {categories.map((category) => (
            <CategoryItem key={category.id} category={category} />
          ))}
        </div>

        {/* Large screens: 8 columns; first 8 on line one, the rest fill the next line from the left */}
        <div className="hidden lg:grid grid-cols-8 gap-x-3 gap-y-2 justify-items-center">
          {categories.map((category) => (
            <CategoryItem key={category.id} category={category} />
          ))}
        </div>

      </div>
    </section>
  );
};

const CategoryItem = ({ category }) => (
  <div className="group flex flex-col items-center gap-2 cursor-pointer w-full max-w-[7rem] md:w-28 lg:w-32">
    <div className="relative w-[5.5rem] h-[5.5rem] md:w-20 md:h-20 lg:w-24 lg:h-24">
      {/* Circle grows on hover; the icon layer inside is scaled back down so the icon keeps its size */}
      <div className="cat-circle absolute inset-0 rounded-full overflow-hidden bg-white border border-borderLight group-hover:bg-primary group-hover:border-primary group-hover:scale-110">
      <div className="absolute inset-0 transition-transform duration-300 ease-in-out group-hover:scale-[0.909]">

      {/* Grey icon — starts centered, slides DOWN and out on hover */}
      <span
        className="absolute inset-0 flex items-center justify-center
                   text-4xl md:text-5xl lg:text-6xl text-primary
                   transition-transform duration-300 ease-in-out
                   group-hover:translate-y-full"
      >
        {category.icon}
      </span>

      {/* White icon — starts above, slides DOWN into place on hover */}
      <span
        className="absolute inset-0 flex items-center justify-center
                   text-4xl md:text-5xl lg:text-6xl text-white
                   -translate-y-full
                   transition-transform duration-300 ease-in-out
                   group-hover:translate-y-0"
      >
        {category.icon}
      </span>

      </div>
      </div>
    </div>
    <p className="text-xs md:text-sm font-semibold text-gray-700 text-center leading-tight">
      {category.name}
    </p>
  </div>
);

export default ShopByCategory;