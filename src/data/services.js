import { Flower2, Snowflake, Ambulance, Route, FlaskConical, HandHeart, PawPrint, Wind } from "lucide-react";
import funeralImg from "../assets/images/funeral-flowers.jpg";
import freezerImg from "../assets/images/freezer-display.jpg";
import ambulanceImg from "../assets/images/ambulance.jpg";
import cabinet2 from "../assets/images/mortuary-cabinet-2.jpg";
import freezer4 from "../assets/images/freezer-box-4.jpg";

// ------------------------------------------------------------------
//  SERVICES - exactly these 8 services (names as you gave them).
//  Home cards, Services page, header dropdown, footer links and every
//  service details page are built from this one list.
//  To change a name or text, edit it here only.
//  Fields: id (page url), title, short, icon, image (optional),
//          intro [paragraphs], points [included], useful [when needed],
//          steps [{title,text}], faq [{q,a}]
// ------------------------------------------------------------------
export const SERVICES = [
  {
    id: "funeral-arrangements",
    title: "Hindu, Muslim and Christian funeral arrangements",
    short: "Complete funeral arrangements as per Hindu, Muslim and Christian customs. One call and we look after everything.",
    icon: Flower2,
    image: funeralImg,
    intro: [
      "When a family is in grief, running around for different things makes it harder. We take care of the arrangements so that you can stay with your relatives and remember your loved one in peace.",
      "We follow the customs of your family and religion. Tell us what you need and we will arrange it, with clear and honest guidance and no pressure to buy anything extra.",
    ],
    points: [
      "Arrangements as per Hindu, Muslim and Christian customs",
      "Flowers, garlands, shroud, bier and other funeral materials",
      "Vehicle for the body and for relatives, as required",
      "Coordination with burial ground, crematorium or church",
      "Pandit or priest arrangement on request",
      "One contact person for the whole family",
    ],
    useful: [
      "The family does not know where to start",
      "Relatives live far away and cannot help with arrangements",
      "You want everything handled by one team",
    ],
    steps: [
      { title: "Call us", text: "Tell us about your family's customs and what you need." },
      { title: "We plan", text: "We explain each item clearly and agree the plan with you." },
      { title: "We arrange", text: "Vehicles, materials and ground or church coordination are arranged." },
      { title: "We stay with you", text: "Our team stays with the family until the ceremony is completed." },
    ],
    faq: [
      { q: "Can we choose only some services?", a: "Yes. You can take the full arrangement or only what you need." },
      { q: "How do we know the cost?", a: "Please call us. We will explain each item and the charges on the phone." },
    ],
  },
  {
    id: "freezer-box-rental",
    title: "Dead body freezer box rental",
    short: "Glass-top stainless steel freezer box delivered to your home, hall or hospital at any hour of the day or night.",
    icon: Snowflake,
    image: freezerImg,
    intro: [
      "A freezer box lets the family keep their loved one at home or in a function hall, in a cool and clean condition, while relatives arrive and the funeral is arranged. It is a stainless steel unit with a glass top and a cooling system.",
      "We deliver the box, place it, check the cooling and explain how it works. The glass top lets family and friends pay their last respects with dignity. We also decorate the box with flowers on request.",
    ],
    points: [
      "Glass-top stainless steel freezer boxes in different designs",
      "Delivery and set-up at home, function hall or hospital",
      "Rent for one day or as many days as required",
      "Available local and non-local, 24 hours a day",
      "Every box is cleaned and checked before it is sent",
      "Flower decoration available on request",
    ],
    useful: [
      "Last respects are to be given at home or in a hall",
      "Close relatives are coming from far away",
      "The funeral is the next day or later",
      "The body has to wait before outstation transport",
    ],
    steps: [
      { title: "Call us", text: "Tell us your location, and the date and time you need the box." },
      { title: "Delivery", text: "Our team brings the box and places it on a flat floor near a power point." },
      { title: "Check and explain", text: "We check the cooling and tell you how to look after it." },
      { title: "Pick-up", text: "After the funeral, we collect the box. You pay for the days used." },
    ],
    faq: [
      { q: "What do we need at the place?", a: "A flat floor space and a normal electric plug point. If there is a power cut, tell us and we will guide you." },
      { q: "Can the box be kept for many days?", a: "Yes, as long as the family needs. Rent is for the days used." },
    ],
  },
  {
    id: "ambulance-hearse",
    title: "Ambulance and hearse transportation",
    short: "A.C. and non A.C. ambulance and hearse vehicles with trained, polite drivers, local and outstation.",
    icon: Ambulance,
    image: ambulanceImg,
    intro: [
      "We provide ambulance and hearse vehicles for shifting patients and for carrying a body from the hospital to home, the burial ground, crematorium or church. Vehicles are kept clean and in working condition, with experienced drivers.",
      "Oxygen and ventilator facility is available on request. When you call, tell us the condition of the patient so that we send the right vehicle.",
    ],
    points: [
      "A.C. and non A.C. ambulances and hearse vehicles",
      "Freezer box ambulance available",
      "Oxygen and ventilator facility on request",
      "Pick-up from hospital or home, drop at the burial ground, crematorium or church",
      "Local and outstation trips",
    ],
    useful: [
      "A patient has to be shifted from one hospital to another",
      "A body has to be taken from the hospital to home",
      "A long distance trip with a freezer box is needed",
    ],
    steps: [
      { title: "Call us", text: "Tell us the pick-up place, the destination and the patient's condition." },
      { title: "We reach you", text: "The ambulance arrives with the driver as quickly as possible." },
      { title: "Safe journey", text: "The driver takes the shortest safe route to the destination." },
    ],
    faq: [
      { q: "Do you send oxygen with the ambulance?", a: "Yes, on request. Please tell us when you call." },
    ],
  },
  {
    id: "outstation-body-transportation",
    title: "Outstation body transportation",
    short: "Safe and dignified transport of mortal remains from Hyderabad to any town, city or village by road.",
    icon: Route,
    image: freezer4,
    intro: [
      "Many families wish to perform the final rites in their native place. We carry the body by road in a freezer box ambulance, with experienced drivers who know long routes.",
      "One family member can travel in the same vehicle. We also guide you about the papers normally needed, so that there are no problems on the way.",
    ],
    points: [
      "Hyderabad to any city, town or village by road",
      "Freezer box kept running during the journey",
      "Guidance on the papers and permissions normally needed",
      "Experienced drivers for long routes",
      "One family member can travel along",
    ],
    useful: [
      "The final rites will be in the native place",
      "Family members live in another city or state",
    ],
    steps: [
      { title: "Call us", text: "Tell us the destination and the hospital or place of pick-up." },
      { title: "Papers", text: "We tell you which papers to keep ready, such as the death certificate and ID proofs." },
      { title: "The journey", text: "The body is carried safely by road with the freezer box running." },
      { title: "Handover", text: "We reach the family at the destination at the agreed time." },
    ],
    faq: [
      { q: "Which papers are needed?", a: "Usually the medical certificate of death and ID proofs. Rules can differ for each case, so call us and we will guide you." },
    ],
  },
  {
    id: "embalming",
    title: "Embalming services",
    short: "Professional embalming to preserve the body when the family needs to wait or travel far.",
    icon: FlaskConical,
    image: cabinet2,
    intro: [
      "Embalming helps to preserve the body for a longer time. It is done by trained persons in hygienic conditions and is useful when the funeral will be after several days.",
      "It is not needed in every case. If you are not sure, call us and we will explain the options honestly so that you can decide what is best for your family.",
    ],
    points: [
      "Done by trained staff in clean conditions",
      "Useful when relatives are travelling from abroad",
      "Helps with long distance transportation",
      "Cold storage in a freezer box until the funeral",
    ],
    useful: [
      "The funeral will be after several days",
      "The body has to travel a very long distance",
      "Close relatives are coming from another country",
    ],
    steps: [
      { title: "Call us", text: "Explain your situation and we will tell you if embalming is needed." },
      { title: "Shifting", text: "The body is brought to our facility safely." },
      { title: "Embalming", text: "Trained staff complete the process with care." },
      { title: "Handover", text: "The body is kept in cold storage or sent as you decide." },
    ],
    faq: [
      { q: "Is embalming compulsory?", a: "No. A freezer box is enough in many cases. We will advise you honestly." },
    ],
  },
  {
    id: "pandit-priest-funeral-materials",
    title: "Pandit, priest and funeral materials",
    short: "Pandit, priest and all funeral materials arranged, so the family need not run around.",
    icon: HandHeart,
    intro: [
      "Finding a pandit or priest and collecting the materials takes time that a family does not have. We arrange the priest as per your tradition and deliver the items required.",
      "Tell us your customs and the list of items. Our team will bring everything to your home or the place of the ceremony.",
    ],
    points: [
      "Pandit or priest as per family tradition",
      "Complete pooja and ritual material",
      "Wood, ghee, cloth, flowers and other items",
      "Home delivery of all required items",
    ],
    useful: [
      "You do not know a pandit or priest in the area",
      "You do not have time to buy the materials",
    ],
    steps: [
      { title: "Call us", text: "Tell us your tradition and the rites to be done." },
      { title: "We arrange", text: "We fix the pandit or priest and prepare the materials." },
      { title: "Delivery", text: "Everything reaches your place on time." },
    ],
    faq: [
      { q: "Do you arrange for all communities?", a: "Yes. We follow the customs of Hindu, Muslim and Christian families." },
    ],
  },
  {
    id: "pet-cremation",
    title: "Pet cremation services",
    short: "A gentle and respectful goodbye for your beloved pet, with pick-up and cremation support.",
    icon: PawPrint,
    intro: [
      "Losing a pet is a real loss. We offer pick-up and cremation arrangements so that you do not have to worry about the practical side.",
      "Our staff understand how you feel and will treat you and your pet with patience and respect.",
    ],
    points: [
      "Pick-up of your pet from home or clinic",
      "Respectful cremation arrangements",
      "Compassionate staff who understand your loss",
      "Short notice service",
    ],
    useful: [
      "Your pet has passed away and you need help at once",
      "You do not know where to arrange a cremation",
    ],
    steps: [
      { title: "Call us", text: "Tell us where your pet is." },
      { title: "Pick-up", text: "Our team reaches and handles your pet gently." },
      { title: "Cremation", text: "Cremation is arranged respectfully and we keep you updated." },
    ],
    faq: [
      { q: "Can we be present?", a: "Please tell us your wish when you call and we will try to arrange it." },
    ],
  },
  {
    id: "oxygen-cylinder",
    title: "Oxygen cylinder delivery",
    short: "Oxygen cylinders delivered quickly to your home or hospital when every minute counts.",
    icon: Wind,
    intro: [
      "A patient being shifted or looked after at home may need oxygen urgently. We deliver oxygen cylinders quickly in Hyderabad.",
      "Cylinders come with regulator and flow meter. You can call us at any hour, day or night.",
    ],
    points: [
      "Quick delivery in Hyderabad",
      "Cylinders with regulator and flow meter",
      "Useful for patients being shifted",
      "Call anytime, day or night",
    ],
    useful: [
      "A patient at home needs oxygen",
      "A patient is being shifted by ambulance",
    ],
    steps: [
      { title: "Call us", text: "Tell us your address and the cylinder size needed." },
      { title: "Delivery", text: "The cylinder is brought quickly with regulator and flow meter." },
    ],
    faq: [
      { q: "Is delivery possible at night?", a: "Yes. We are available 24 x 7." },
    ],
  },
];
















// import {
//   Building2, Snowflake, Bus, CarFront, Package, Ambulance, Route, FlaskConical, HandHeart, PawPrint, Wind,
// } from "lucide-react";
// import funeralImg from "../assets/images/funeral-flowers.jpg";
// import freezerImg from "../assets/images/freezer-display.jpg";
// import ambulanceImg from "../assets/images/ambulance.jpg";
// import cabinet1 from "../assets/images/mortuary-cabinet-1.jpg";
// import cabinet2 from "../assets/images/mortuary-cabinet-2.jpg";
// import freezer4 from "../assets/images/freezer-box-4.jpg";

// // ------------------------------------------------------------------
// //  SERVICES  (one place - Home cards, Services page, header dropdown,
// //  footer links and every service details page are built from this)
// //
// //  1st and 2nd service names are EXACTLY as printed on your visiting card:
// //     "Mortuary Room"  and  "Death Body Freezer Box on Rent"
// //  Change a name here and it changes everywhere.
// //
// //  Fields: id (page url), title, short, icon, image (optional),
// //          intro [paragraphs], points [what is included], useful [when you need it],
// //          steps [{title,text}], faq [{q,a}]
// // ------------------------------------------------------------------
// export const SERVICES = [
//   {
//     id: "mortuary-room",
//     title: "Mortuary Room",
//     short: "Clean, cold mortuary room storage where the body is kept safely until the family is ready for the final rites.",
//     icon: Building2,
//     image: cabinet1,
//     intro: [
//       "When the funeral cannot happen on the same day, the body needs to be kept cold and in a clean place. Our mortuary room has stainless steel cold storage cabinets that keep the body safe for as long as the family needs.",
//       "The room is kept clean, the cabinets are cleaned between uses, and our staff handle every person with care and respect. Families can come to pay last respects at a time that suits them.",
//     ],
//     points: [
//       "Stainless steel cold storage cabinets",
//       "Clean, quiet and well maintained room in Ameerpet, Hyderabad",
//       "Body received from hospital or home at any hour, day or night",
//       "Kept for one day or as many days as the family requires",
//       "Trained staff who handle the body with dignity",
//       "Easy to combine with ambulance, embalming and funeral arrangements",
//     ],
//     useful: [
//       "Relatives are travelling from another city or abroad",
//       "The funeral is planned for the next day or later",
//       "There is no space or arrangement at home",
//       "A post-mortem or paper formalities are pending",
//     ],
//     steps: [
//       { title: "Call us", text: "Tell us where the body is and when you need it shifted." },
//       { title: "We shift the body", text: "Our ambulance or hearse brings the body to the mortuary room." },
//       { title: "Safe storage", text: "The body is kept in a cold storage cabinet and we keep you informed." },
//       { title: "Handover", text: "When the family is ready, we hand over the body and can arrange transport and rites." },
//     ],
//     faq: [
//       { q: "For how many days can the body be kept?", a: "As long as the family needs. Rent is taken for the days used. Please call us to know the current rate." },
//       { q: "Can the family visit the mortuary room?", a: "Yes. Please call us before you come so that our staff can receive you properly." },
//     ],
//   },
//   {
//     id: "death-body-freezer-box-on-rent",
//     title: "Death Body Freezer Box on Rent",
//     short: "Glass-top stainless steel freezer box delivered to your home, hall or hospital at any hour of the day or night.",
//     icon: Snowflake,
//     image: freezerImg,
//     intro: [
//       "A freezer box lets the family keep their loved one at home or in a function hall, in a cool and clean condition, while relatives arrive and the funeral is arranged. It is a stainless steel unit with a glass top and a cooling system.",
//       "We deliver the box, place it, check the cooling and explain how it works. The glass top lets family and friends pay their last respects with dignity. We also decorate the box with flowers on request.",
//     ],
//     points: [
//       "Glass-top stainless steel freezer boxes in different designs",
//       "Delivery and set-up at home, function hall or hospital",
//       "Rent for one day or as many days as required",
//       "Available local and non-local, 24 hours a day",
//       "Every box is cleaned and checked before it is sent",
//       "Flower decoration available on request",
//     ],
//     useful: [
//       "Last respects are to be given at home or in a hall",
//       "Close relatives are coming from far away",
//       "The funeral is the next day or later",
//       "The body has to wait before outstation transport",
//     ],
//     steps: [
//       { title: "Call us", text: "Tell us your location, and the date and time you need the box." },
//       { title: "Delivery", text: "Our team brings the box and places it on a flat floor near a power point." },
//       { title: "Check and explain", text: "We check the cooling and tell you how to look after it." },
//       { title: "Pick-up", text: "After the funeral, we collect the box. You pay for the days used." },
//     ],
//     faq: [
//       { q: "What do we need at the place?", a: "A flat floor space and a normal electric plug point. If there is a power cut, tell us and we will guide you." },
//       { q: "Can the box be kept for many days?", a: "Yes, as long as the family needs. Rent is for the days used." },
//     ],
//   },
//   {
//     id: "last-journey-bus",
//     title: "Last Journey Bus",
//     short: "A comfortable bus for relatives and friends to travel together to the burial ground, crematorium or church.",
//     icon: Bus,
//     intro: [
//       "On the day of the funeral, many relatives and friends want to travel together with the family. Our last journey bus makes this simple, so that nobody has to arrange separate vehicles in a stressful hour.",
//       "A polite and experienced driver takes everyone to the place of the final rites and brings them back. Tell us the route, the timing and the number of people when you call.",
//     ],
//     points: [
//       "Bus for the funeral procession and the family",
//       "Pick-up from home, hall or hospital and drop at the burial ground, crematorium or church",
//       "Experienced and polite drivers",
//       "Can be booked along with hearse and freezer box service",
//       "Available for local travel in Hyderabad and Secunderabad",
//     ],
//     useful: [
//       "A large number of relatives will attend the funeral",
//       "The burial ground or crematorium is far from the house",
//       "The family wants everyone to travel together",
//     ],
//     steps: [
//       { title: "Call us", text: "Tell us the pick-up place, the destination, the time and the number of people." },
//       { title: "Confirm", text: "We confirm the vehicle and arrival time." },
//       { title: "Journey", text: "The bus reaches on time and the driver follows the family's instructions." },
//     ],
//     faq: [
//       { q: "How early should we book?", a: "Call us as soon as the funeral time is fixed. Same-day booking is often possible, but earlier is better." },
//     ],
//   },
//   {
//     id: "hearse-service",
//     title: "Hearse Service",
//     short: "A respectful hearse vehicle with a trained driver to carry the body from the house or hospital to the final place of rest.",
//     icon: CarFront,
//     intro: [
//       "A hearse is a dignified vehicle made to carry the body. We provide the vehicle with a trained driver who understands how sensitive this journey is.",
//       "We can take the body from the hospital, the mortuary room or the home to the burial ground, crematorium or church, in Hyderabad and nearby towns.",
//     ],
//     points: [
//       "Clean hearse vehicle with a trained and polite driver",
//       "A.C. and non A.C. options",
//       "Pick-up from hospital, home or mortuary room",
//       "Drop at burial ground, crematorium, church or any place you tell us",
//       "Can be combined with freezer box and funeral arrangements",
//     ],
//     useful: [
//       "The body has to be taken from the hospital to the house",
//       "The funeral procession has to reach the burial ground or crematorium",
//       "The family wants a respectful vehicle instead of a normal car",
//     ],
//     steps: [
//       { title: "Call us", text: "Tell us the pick-up place, the drop place and the time." },
//       { title: "We arrive", text: "The hearse reaches the place with the driver at the agreed time." },
//       { title: "The journey", text: "The body is handled carefully and taken to the destination." },
//     ],
//     faq: [
//       { q: "Is the hearse available at night?", a: "Yes. We work 24 hours a day, all 7 days of the week." },
//     ],
//   },
//   {
//     id: "undertakers-all-packages",
//     title: "Undertakers All Packages",
//     short: "Complete undertaker packages for Hindu, Muslim and Christian families. One call and we look after everything.",
//     icon: Package,
//     image: funeralImg,
//     intro: [
//       "When a family is in grief, running around for different things makes it harder. Our undertaker packages bring everything together, so you can stay with your relatives while we take care of the arrangements.",
//       "We follow the customs of your family and religion. Tell us what you need and we will plan a package that fits, with clear and honest guidance and no pressure to buy anything extra.",
//     ],
//     points: [
//       "Arrangements as per Hindu, Muslim and Christian customs",
//       "Freezer box, mortuary room, hearse and bus as required",
//       "Flowers, garlands, shroud, bier and other funeral materials",
//       "Pandit or priest arrangement",
//       "Coordination with burial ground, crematorium or church",
//       "One contact person for the whole family",
//     ],
//     useful: [
//       "The family does not know where to start",
//       "Relatives live far away and cannot help with arrangements",
//       "You want everything handled by one team",
//     ],
//     steps: [
//       { title: "Call us", text: "Tell us about your family's customs and what you need." },
//       { title: "We plan", text: "We suggest the package and explain each item clearly." },
//       { title: "We arrange", text: "Vehicles, materials, priest and ground coordination are arranged." },
//       { title: "We stay with you", text: "Our team stays with the family until the ceremony is completed." },
//     ],
//     faq: [
//       { q: "Can we choose only some services?", a: "Yes. You can take the full package or only the services you need." },
//       { q: "How do we know the cost?", a: "Please call us. We will explain each item and the charges on the phone." },
//     ],
//   },
//   {
//     id: "ambulance-service",
//     title: "Ambulance Service",
//     short: "A.C. and non A.C. ambulances with oxygen and ventilator facility, with polite and trained drivers.",
//     icon: Ambulance,
//     image: ambulanceImg,
//     intro: [
//       "We provide ambulances for shifting patients and for carrying a body from the hospital to home or mortuary. Vehicles are kept clean and in working condition, with experienced drivers.",
//       "Oxygen and ventilator facility is available on request. When you call, tell us the condition of the patient so that we send the right vehicle.",
//     ],
//     points: [
//       "A.C. and non A.C. ambulances",
//       "Freezer box ambulance available",
//       "Oxygen and ventilator facility on request",
//       "Pick-up from hospital, home or mortuary",
//       "Local and outstation trips",
//     ],
//     useful: [
//       "A patient has to be shifted from one hospital to another",
//       "A body has to be taken from the hospital to home",
//       "A long distance trip with a freezer box is needed",
//     ],
//     steps: [
//       { title: "Call us", text: "Tell us the pick-up place, the destination and the patient's condition." },
//       { title: "We reach you", text: "The ambulance arrives with the driver as quickly as possible." },
//       { title: "Safe journey", text: "The driver takes the shortest safe route to the destination." },
//     ],
//     faq: [
//       { q: "Do you send oxygen with the ambulance?", a: "Yes, on request. Please tell us when you call." },
//     ],
//   },
//   {
//     id: "outstation-body-transportation",
//     title: "Outstation Body Transportation",
//     short: "Safe and dignified transport of mortal remains from Hyderabad to any town, city or village by road.",
//     icon: Route,
//     image: freezer4,
//     intro: [
//       "Many families wish to perform the final rites in their native place. We carry the body by road in a freezer box ambulance, with experienced drivers who know long routes.",
//       "One family member can travel in the same vehicle. We also guide you about the papers normally needed, so that there are no problems on the way.",
//     ],
//     points: [
//       "Hyderabad to any city, town or village by road",
//       "Freezer box kept running during the journey",
//       "Guidance on the papers and permissions normally needed",
//       "Experienced drivers for long routes",
//       "One family member can travel along",
//     ],
//     useful: [
//       "The final rites will be in the native place",
//       "Family members live in another city or state",
//     ],
//     steps: [
//       { title: "Call us", text: "Tell us the destination and the hospital or place of pick-up." },
//       { title: "Papers", text: "We tell you which papers to keep ready, such as the death certificate and ID proofs." },
//       { title: "The journey", text: "The body is carried safely by road with the freezer box running." },
//       { title: "Handover", text: "We reach the family at the destination at the agreed time." },
//     ],
//     faq: [
//       { q: "Which papers are needed?", a: "Usually the medical certificate of death and ID proofs. Rules can differ for each case, so call us and we will guide you." },
//     ],
//   },
//   {
//     id: "embalming",
//     title: "Embalming Services",
//     short: "Professional embalming to preserve the body when the family needs to wait or travel far.",
//     icon: FlaskConical,
//     image: cabinet2,
//     intro: [
//       "Embalming helps to preserve the body for a longer time. It is done by trained persons in hygienic conditions and is useful when the funeral will be after several days.",
//       "It is not needed in every case. If you are not sure, call us and we will explain the options honestly so that you can decide what is best for your family.",
//     ],
//     points: [
//       "Done by trained staff in clean conditions",
//       "Useful when relatives are travelling from abroad",
//       "Helps with long distance transportation",
//       "Mortuary room cold storage also available",
//     ],
//     useful: [
//       "The funeral will be after several days",
//       "The body has to travel a very long distance",
//       "Close relatives are coming from another country",
//     ],
//     steps: [
//       { title: "Call us", text: "Explain your situation and we will tell you if embalming is needed." },
//       { title: "Shifting", text: "The body is brought to our facility safely." },
//       { title: "Embalming", text: "Trained staff complete the process with care." },
//       { title: "Handover", text: "The body is kept in cold storage or sent as you decide." },
//     ],
//     faq: [
//       { q: "Is embalming compulsory?", a: "No. Freezer box or mortuary room storage is enough in many cases. We will advise you honestly." },
//     ],
//   },
//   {
//     id: "pandit-priest-funeral-materials",
//     title: "Pandit, Priest & Funeral Materials",
//     short: "Pandit, priest and all funeral materials arranged, so the family need not run around.",
//     icon: HandHeart,
//     intro: [
//       "Finding a pandit or priest and collecting the materials takes time that a family does not have. We arrange the priest as per your tradition and deliver the items required.",
//       "Tell us your customs and the list of items. Our team will bring everything to your home or the place of the ceremony.",
//     ],
//     points: [
//       "Pandit or priest as per family tradition",
//       "Complete pooja and ritual material",
//       "Wood, ghee, cloth, flowers and other items",
//       "Home delivery of all required items",
//     ],
//     useful: [
//       "You do not know a pandit or priest in the area",
//       "You do not have time to buy the materials",
//     ],
//     steps: [
//       { title: "Call us", text: "Tell us your tradition and the rites to be done." },
//       { title: "We arrange", text: "We fix the pandit or priest and prepare the materials." },
//       { title: "Delivery", text: "Everything reaches your place on time." },
//     ],
//     faq: [
//       { q: "Do you arrange for all communities?", a: "Yes. We follow the customs of Hindu, Muslim and Christian families." },
//     ],
//   },
//   {
//     id: "pet-cremation",
//     title: "Pet Cremation Services",
//     short: "A gentle and respectful goodbye for your beloved pet, with pick-up and cremation support.",
//     icon: PawPrint,
//     intro: [
//       "Losing a pet is a real loss. We offer pick-up and cremation arrangements so that you do not have to worry about the practical side.",
//       "Our staff understand how you feel and will treat you and your pet with patience and respect.",
//     ],
//     points: [
//       "Pick-up of your pet from home or clinic",
//       "Respectful cremation arrangements",
//       "Compassionate staff who understand your loss",
//       "Short notice service",
//     ],
//     useful: [
//       "Your pet has passed away and you need help at once",
//       "You do not know where to arrange a cremation",
//     ],
//     steps: [
//       { title: "Call us", text: "Tell us where your pet is." },
//       { title: "Pick-up", text: "Our team reaches and handles your pet gently." },
//       { title: "Cremation", text: "Cremation is arranged respectfully and we keep you updated." },
//     ],
//     faq: [
//       { q: "Can we be present?", a: "Please tell us your wish when you call and we will try to arrange it." },
//     ],
//   },
//   {
//     id: "oxygen-cylinder-delivery",
//     title: "Oxygen Cylinder Delivery",
//     short: "Oxygen cylinders delivered quickly to your home or hospital when every minute counts.",
//     icon: Wind,
//     intro: [
//       "A patient being shifted or looked after at home may need oxygen urgently. We deliver oxygen cylinders quickly in Hyderabad.",
//       "Cylinders come with regulator and flow meter. You can call us at any hour, day or night.",
//     ],
//     points: [
//       "Quick delivery in Hyderabad",
//       "Cylinders with regulator and flow meter",
//       "Useful for patients being shifted",
//       "Call anytime, day or night",
//     ],
//     useful: [
//       "A patient at home needs oxygen",
//       "A patient is being shifted by ambulance",
//     ],
//     steps: [
//       { title: "Call us", text: "Tell us your address and the cylinder size needed." },
//       { title: "Delivery", text: "The cylinder is brought quickly with regulator and flow meter." },
//     ],
//     faq: [
//       { q: "Is delivery possible at night?", a: "Yes. We are available 24 x 7." },
//     ],
//   },
// ];
