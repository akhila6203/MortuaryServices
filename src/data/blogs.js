import funeralImg from "../assets/images/funeral-flowers.jpg";
import freezerDisplay from "../assets/images/freezer-display.jpg";
import ambulanceImg from "../assets/images/ambulance.jpg";
import cabinet1 from "../assets/images/mortuary-cabinet-1.jpg";
import freezer4 from "../assets/images/freezer-box-4.jpg";
import freezer2 from "../assets/images/freezer-box-2.jpg";

// Content blocks: { type: "h", text } for sub headings, { type: "p", text } for paragraphs,
// { type: "ul", items: [] } for lists.
const RAW_BLOGS = [
  {
    slug: "what-to-do-after-a-death-in-hyderabad",
    title: "What to do first when a family member passes away",
    excerpt: "A calm, step by step guide for the first few hours, at home or in the hospital.",
    category: "Guidance",
    date: "2026-12-02",
    readTime: "4 min read",
    image: funeralImg,
    content: [
      { type: "p", text: "Losing someone is never easy, and the first hours are often confusing. Knowing the basic steps can make things a little lighter for the family." },
      { type: "h", text: "1. Get the death confirmed" },
      { type: "p", text: "If the person passed away in a hospital, the doctor will issue the medical certificate of death. If it happened at home, call the family doctor or a nearby hospital to confirm and give the certificate." },
      { type: "h", text: "2. Inform close relatives" },
      { type: "p", text: "Ask one or two trusted people to inform the rest of the family. This saves you from repeating the sad news again and again." },
      { type: "h", text: "3. Keep the necessary papers ready" },
      { type: "ul", items: ["Medical certificate of death", "ID proof of the deceased and of a family member", "Hospital discharge or summary papers, if any"] },
      { type: "h", text: "4. Call for support" },
      { type: "p", text: "If relatives need time to arrive, a freezer box can keep the body in good condition. If the final rites are in another town, we can arrange transportation. You can call us any time, day or night, and we will guide you patiently." },
    ],
  },
  {
    slug: "how-a-dead-body-freezer-box-works",
    title: "How a dead body freezer box works and when you need one",
    excerpt: "Simple answers about freezer boxes, set-up at home and how long they can be used.",
    category: "Freezer Box",
    date: "2026-11-24",
    readTime: "3 min read",
    image: freezerDisplay,
    content: [
      { type: "p", text: "A dead body freezer box is a stainless steel unit with a glass top and a cooling system. It keeps the body at a low temperature so that the family can wait for relatives or for the funeral time without worry." },
      { type: "h", text: "When is it useful?" },
      { type: "ul", items: ["Relatives are travelling from another city or country", "The funeral is planned for the next day", "The body must be kept at home or in a function hall for last respects"] },
      { type: "h", text: "What do you need at the place?" },
      { type: "p", text: "Only a flat floor space and a normal electric plug point. Our team brings the box, places it, checks the cooling and explains how it works. If there is a power cut, tell us and we will help." },
      { type: "h", text: "Cleanliness" },
      { type: "p", text: "Every box is cleaned before it is sent. The glass top lets family members see their loved one for the last time with dignity." },
    ],
  },
  {
    slug: "outstation-body-transportation-guide",
    title: "Outstation body transportation: how it is done safely",
    excerpt: "Taking a loved one back to their native place needs planning. Here is what to expect.",
    category: "Transportation",
    date: "2026-11-15",
    readTime: "4 min read",
    image: ambulanceImg,
    content: [
      { type: "p", text: "Many families in Hyderabad wish to perform the final rites in their native village or town. With proper planning, this can be done by road in a safe and respectful way." },
      { type: "h", text: "Papers normally required" },
      { type: "ul", items: ["Medical certificate of death from the hospital or doctor", "ID proof of the deceased and of the person accompanying", "Police intimation or NOC where the case is medico-legal"] },
      { type: "p", text: "Rules can differ by case and by route, so please tell us the details when you call and we will guide you." },
      { type: "h", text: "During the journey" },
      { type: "p", text: "A freezer box ambulance keeps the body cool throughout the drive. Our drivers are experienced on long routes and one family member can travel along in the same vehicle." },
    ],
  },
  {
    slug: "last-rites-hindu-muslim-christian",
    title: "Hindu, Muslim and Christian last rites: how we help",
    excerpt: "Every faith has its own way of saying goodbye. We follow your family's customs.",
    category: "Funeral",
    date: "2026-11-05",
    readTime: "5 min read",
    image: freezer2,
    content: [
      { type: "p", text: "Every family follows its own traditions. Our work is to remove the running around, so that you can focus on the ceremony and on each other." },
      { type: "h", text: "Hindu families" },
      { type: "p", text: "We arrange pandit, bier, flowers, wood and other material, and coordinate with the crematorium or cremation ground." },
      { type: "h", text: "Muslim families" },
      { type: "p", text: "We help with the vehicle, shroud and other required items and coordinate with the graveyard so that the burial can happen without delay." },
      { type: "h", text: "Christian families" },
      { type: "p", text: "We help with the casket, flowers, vehicle and coordination with the church and the cemetery." },
      { type: "p", text: "Tell us your customs and our team will follow your instructions at each step." },
    ],
  },
  {
    slug: "embalming-explained",
    title: "Embalming explained in simple words",
    excerpt: "What embalming is, why families choose it and what to ask before you decide.",
    category: "Embalming",
    date: "2026-10-27",
    readTime: "3 min read",
    image: cabinet1,
    content: [
      { type: "p", text: "Embalming is a process that helps preserve the body for a longer time. It is done by trained persons in clean conditions." },
      { type: "h", text: "Why do families choose it?" },
      { type: "ul", items: ["The funeral will be after several days", "Close relatives are coming from abroad", "The body has to travel a long distance"] },
      { type: "p", text: "It is not needed in every case. If you are not sure, call us and we will explain the options honestly so that you can take the right decision for your family." },
    ],
  },
  {
    slug: "pet-cremation-a-respectful-goodbye",
    title: "Pet cremation: a respectful goodbye to a family member",
    excerpt: "For many of us a pet is family. Here is how we help you say goodbye.",
    category: "Pet Services",
    date: "2026-10-18",
    readTime: "3 min read",
    image: freezer4,
    content: [
      { type: "p", text: "Losing a pet is a real loss, and it deserves care. We offer pick-up and cremation arrangements so that you do not have to worry about the practical side." },
      { type: "h", text: "How it works" },
      { type: "ul", items: ["Call us and tell us where your pet is", "Our team reaches the place and handles your pet gently", "Cremation is arranged respectfully and we update you"] },
      { type: "p", text: "We understand that this is a difficult time, and our staff will treat you with patience." },
    ],
  },
];

// ---- Extra detailed content, added after the original article text ----
const EXTRA = {
  "what-to-do-after-a-death-in-hyderabad": [
    { type: "h", text: "5. Decide where the body will be kept" },
    { type: "p", text: "If the funeral will not happen the same day, decide whether the body will be kept at home, or in a function hall. Keeping the body cold is important, especially in summer. A freezer box can be placed at home or in the hall, and it is a good choice when relatives will take a day or two to arrive." },
    { type: "h", text: "6. Choose the place and time of the final rites" },
    { type: "p", text: "Talk with the elders of the family and fix the burial ground, crematorium or church, and the time. Once the time is fixed, the vehicle, priest or pandit and the materials can be arranged around it. If the rites will be in your native place, the body can be taken there by road." },
    { type: "h", text: "7. Keep one person for coordination" },
    { type: "p", text: "Ask one calm and trusted relative to coordinate with the hospital, the vehicle, the priest and the rest of the family. When many people give different instructions, mistakes and delays happen." },
    { type: "h", text: "8. Take care of the family" },
    { type: "p", text: "In the middle of arrangements, remember to drink water and eat something, and to take care of elders and children. You do not have to do everything alone. Our team is available 24 hours a day and can guide you at each step, from the first phone call to the end of the ceremony." },
  ],
  "how-a-dead-body-freezer-box-works": [
    { type: "h", text: "How does it keep the body cool?" },
    { type: "p", text: "The unit works like a large refrigerator. A cooling system with a compressor keeps the inside at a low temperature, and the stainless steel body and the glass top keep the cold inside. The box needs a normal electric supply to keep running." },
    { type: "h", text: "How is it delivered?" },
    { type: "p", text: "The box is carried in our vehicle and placed on a flat floor, in a hall, a house or outside under a shed. We check the cooling before we leave, and we give you a phone number to call if you have any doubt." },
    { type: "h", text: "How long can it be used?" },
    { type: "p", text: "It can be used for as long as the family needs. Rent is taken for the days used, so you only pay for what you use. Please call us to know the current rate." },
    { type: "h", text: "Freezer box or embalming?" },
    { type: "p", text: "If the family wants to keep the body at home or in a hall for visitors to pay last respects, a freezer box is the right choice. If the funeral will be after several days, or the body has to travel a long distance, embalming may also be needed. We provide both, and we will help you decide." },
    { type: "h", text: "Flower decoration" },
    { type: "p", text: "On request, the box can be decorated with flowers and garlands, so that the place looks peaceful and respectful for the visitors." },
  ],
  "outstation-body-transportation-guide": [
    { type: "h", text: "Planning the trip" },
    { type: "p", text: "Tell us the pick-up place, the destination and the time you would like to reach. We will tell you how long the journey will take and plan any stops. For long routes, we keep the freezer box running all the way." },
    { type: "h", text: "Who can travel along?" },
    { type: "p", text: "Usually one or two family members can travel in the same vehicle. Others can follow in a separate car. Tell us the number of people so that we can suggest the right arrangement." },
    { type: "h", text: "At the destination" },
    { type: "p", text: "We take the body to the house, hall or burial ground as the family wishes. If a freezer box is needed at the native place for the next day, we can arrange it with the same trip." },
    { type: "h", text: "Things to keep ready" },
    { type: "ul", items: ["A few copies of the death certificate", "ID proofs of the family member who will travel", "Phone numbers of relatives at the destination", "Instructions about where to go at the destination"] },
  ],
  "last-rites-hindu-muslim-christian": [
    { type: "h", text: "What we do not do" },
    { type: "p", text: "We do not tell a family how a ceremony should be done. Your elders, priest, maulvi or pastor decide that. We only provide what is needed and make sure everything arrives on time." },
    { type: "h", text: "Vehicles and travel" },
    { type: "p", text: "A hearse or ambulance can carry the body to the burial ground, crematorium or church. Booking the vehicle along with the other arrangements keeps the timing simple." },
    { type: "h", text: "Materials" },
    { type: "p", text: "Flowers, garlands, cloth, wood and other items can be delivered to your house. Give us your list and we will bring the items, so that nobody has to go shopping on the day of the funeral." },
    { type: "h", text: "Timing" },
    { type: "p", text: "Many ceremonies have a fixed time. We plan the vehicle and materials around that time, and our team reaches early so that the family does not wait." },
  ],
  "embalming-explained": [
    { type: "h", text: "What happens during embalming?" },
    { type: "p", text: "Trained staff clean the body and use a preserving process that slows down natural changes. The body is then dressed and kept in cold storage or sent to the family. The whole process is done in clean conditions and with respect." },
    { type: "h", text: "Questions to ask before you decide" },
    { type: "ul", items: ["How many days will pass before the funeral?", "Will the body travel a long distance?", "Is cold storage in a freezer box enough?", "Does our family tradition allow embalming?"] },
    { type: "h", text: "Alternatives" },
    { type: "p", text: "For one or two days, a freezer box is often enough. Embalming is for longer waiting times and long journeys. We will always tell you honestly if it is not needed." },
  ],
  "pet-cremation-a-respectful-goodbye": [
    { type: "h", text: "What to do first" },
    { type: "p", text: "Wrap your pet gently in a clean cloth and keep it in a cool place until our team arrives. If your pet died at a clinic, tell the clinic that you will arrange the cremation yourself." },
    { type: "h", text: "Saying goodbye" },
    { type: "p", text: "Some families like to say a few words, place flowers or keep a small memory such as a collar. Tell us your wishes when you call and we will try to follow them." },
    { type: "h", text: "Taking care of children" },
    { type: "p", text: "Children feel the loss of a pet deeply. Speak to them honestly and gently, and let them take part in the goodbye if they wish." },
  ],
};

const RAW_WITH_EXTRA = RAW_BLOGS.map((p) => ({ ...p, content: [...p.content, ...(EXTRA[p.slug] || [])] }));
export const BLOGS = RAW_WITH_EXTRA;

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });














// import funeralImg from "../assets/images/funeral-flowers.jpg";
// import freezerDisplay from "../assets/images/freezer-display.jpg";
// import ambulanceImg from "../assets/images/ambulance.jpg";
// import cabinet1 from "../assets/images/mortuary-cabinet-1.jpg";
// import freezer4 from "../assets/images/freezer-box-4.jpg";
// import freezer2 from "../assets/images/freezer-box-2.jpg";

// // Content blocks: { type: "h", text } for sub headings, { type: "p", text } for paragraphs,
// // { type: "ul", items: [] } for lists.
// const RAW_BLOGS = [
//   {
//     slug: "what-to-do-after-a-death-in-hyderabad",
//     title: "What to do first when a family member passes away",
//     excerpt: "A calm, step by step guide for the first few hours, at home or in the hospital.",
//     category: "Guidance",
//     date: "2026-12-02",
//     readTime: "4 min read",
//     image: funeralImg,
//     content: [
//       { type: "p", text: "Losing someone is never easy, and the first hours are often confusing. Knowing the basic steps can make things a little lighter for the family." },
//       { type: "h", text: "1. Get the death confirmed" },
//       { type: "p", text: "If the person passed away in a hospital, the doctor will issue the medical certificate of death. If it happened at home, call the family doctor or a nearby hospital to confirm and give the certificate." },
//       { type: "h", text: "2. Inform close relatives" },
//       { type: "p", text: "Ask one or two trusted people to inform the rest of the family. This saves you from repeating the sad news again and again." },
//       { type: "h", text: "3. Keep the necessary papers ready" },
//       { type: "ul", items: ["Medical certificate of death", "ID proof of the deceased and of a family member", "Hospital discharge or summary papers, if any"] },
//       { type: "h", text: "4. Call for support" },
//       { type: "p", text: "If relatives need time to arrive, a freezer box can keep the body in good condition. If the final rites are in another town, we can arrange transportation. You can call us any time, day or night, and we will guide you patiently." },
//     ],
//   },
//   {
//     slug: "how-a-dead-body-freezer-box-works",
//     title: "How a dead body freezer box works and when you need one",
//     excerpt: "Simple answers about freezer boxes, set-up at home and how long they can be used.",
//     category: "Freezer Box",
//     date: "2026-11-24",
//     readTime: "3 min read",
//     image: freezerDisplay,
//     content: [
//       { type: "p", text: "A dead body freezer box is a stainless steel unit with a glass top and a cooling system. It keeps the body at a low temperature so that the family can wait for relatives or for the funeral time without worry." },
//       { type: "h", text: "When is it useful?" },
//       { type: "ul", items: ["Relatives are travelling from another city or country", "The funeral is planned for the next day", "The body must be kept at home or in a function hall for last respects"] },
//       { type: "h", text: "What do you need at the place?" },
//       { type: "p", text: "Only a flat floor space and a normal electric plug point. Our team brings the box, places it, checks the cooling and explains how it works. If there is a power cut, tell us and we will help." },
//       { type: "h", text: "Cleanliness" },
//       { type: "p", text: "Every box is cleaned before it is sent. The glass top lets family members see their loved one for the last time with dignity." },
//     ],
//   },
//   {
//     slug: "outstation-body-transportation-guide",
//     title: "Outstation body transportation: how it is done safely",
//     excerpt: "Taking a loved one back to their native place needs planning. Here is what to expect.",
//     category: "Transportation",
//     date: "2026-11-15",
//     readTime: "4 min read",
//     image: ambulanceImg,
//     content: [
//       { type: "p", text: "Many families in Hyderabad wish to perform the final rites in their native village or town. With proper planning, this can be done by road in a safe and respectful way." },
//       { type: "h", text: "Papers normally required" },
//       { type: "ul", items: ["Medical certificate of death from the hospital or doctor", "ID proof of the deceased and of the person accompanying", "Police intimation or NOC where the case is medico-legal"] },
//       { type: "p", text: "Rules can differ by case and by route, so please tell us the details when you call and we will guide you." },
//       { type: "h", text: "During the journey" },
//       { type: "p", text: "A freezer box ambulance keeps the body cool throughout the drive. Our drivers are experienced on long routes and one family member can travel along in the same vehicle." },
//     ],
//   },
//   {
//     slug: "last-rites-hindu-muslim-christian",
//     title: "Hindu, Muslim and Christian last rites: how we help",
//     excerpt: "Every faith has its own way of saying goodbye. We follow your family's customs.",
//     category: "Funeral",
//     date: "2026-11-05",
//     readTime: "5 min read",
//     image: freezer2,
//     content: [
//       { type: "p", text: "Every family follows its own traditions. Our work is to remove the running around, so that you can focus on the ceremony and on each other." },
//       { type: "h", text: "Hindu families" },
//       { type: "p", text: "We arrange pandit, bier, flowers, wood and other material, and coordinate with the crematorium or cremation ground." },
//       { type: "h", text: "Muslim families" },
//       { type: "p", text: "We help with the vehicle, shroud and other required items and coordinate with the graveyard so that the burial can happen without delay." },
//       { type: "h", text: "Christian families" },
//       { type: "p", text: "We help with the casket, flowers, vehicle and coordination with the church and the cemetery." },
//       { type: "p", text: "Tell us your customs and our team will follow your instructions at each step." },
//     ],
//   },
//   {
//     slug: "embalming-explained",
//     title: "Embalming explained in simple words",
//     excerpt: "What embalming is, why families choose it and what to ask before you decide.",
//     category: "Embalming",
//     date: "2026-10-27",
//     readTime: "3 min read",
//     image: cabinet1,
//     content: [
//       { type: "p", text: "Embalming is a process that helps preserve the body for a longer time. It is done by trained persons in clean conditions." },
//       { type: "h", text: "Why do families choose it?" },
//       { type: "ul", items: ["The funeral will be after several days", "Close relatives are coming from abroad", "The body has to travel a long distance"] },
//       { type: "p", text: "It is not needed in every case. If you are not sure, call us and we will explain the options honestly so that you can take the right decision for your family." },
//     ],
//   },
//   {
//     slug: "pet-cremation-a-respectful-goodbye",
//     title: "Pet cremation: a respectful goodbye to a family member",
//     excerpt: "For many of us a pet is family. Here is how we help you say goodbye.",
//     category: "Pet Services",
//     date: "2026-10-18",
//     readTime: "3 min read",
//     image: freezer4,
//     content: [
//       { type: "p", text: "Losing a pet is a real loss, and it deserves care. We offer pick-up and cremation arrangements so that you do not have to worry about the practical side." },
//       { type: "h", text: "How it works" },
//       { type: "ul", items: ["Call us and tell us where your pet is", "Our team reaches the place and handles your pet gently", "Cremation is arranged respectfully and we update you"] },
//       { type: "p", text: "We understand that this is a difficult time, and our staff will treat you with patience." },
//     ],
//   },
// ];

// // ---- Extra detailed content, added after the original article text ----
// const EXTRA = {
//   "what-to-do-after-a-death-in-hyderabad": [
//     { type: "h", text: "5. Decide where the body will be kept" },
//     { type: "p", text: "If the funeral will not happen the same day, decide whether the body will be kept at home, in a function hall or in a mortuary room. Keeping the body cold is important, especially in summer. A freezer box can be placed at home, and a mortuary room is a good choice when there is no space or when relatives will take a day or two to arrive." },
//     { type: "h", text: "6. Choose the place and time of the final rites" },
//     { type: "p", text: "Talk with the elders of the family and fix the burial ground, crematorium or church, and the time. Once the time is fixed, the vehicle, priest or pandit and the materials can be arranged around it. If the rites will be in your native place, the body can be taken there by road." },
//     { type: "h", text: "7. Keep one person for coordination" },
//     { type: "p", text: "Ask one calm and trusted relative to coordinate with the hospital, the vehicle, the priest and the rest of the family. When many people give different instructions, mistakes and delays happen." },
//     { type: "h", text: "8. Take care of the family" },
//     { type: "p", text: "In the middle of arrangements, remember to drink water and eat something, and to take care of elders and children. You do not have to do everything alone. Our team is available 24 hours a day and can guide you at each step, from the first phone call to the end of the ceremony." },
//   ],
//   "how-a-dead-body-freezer-box-works": [
//     { type: "h", text: "How does it keep the body cool?" },
//     { type: "p", text: "The unit works like a large refrigerator. A cooling system with a compressor keeps the inside at a low temperature, and the stainless steel body and the glass top keep the cold inside. The box needs a normal electric supply to keep running." },
//     { type: "h", text: "How is it delivered?" },
//     { type: "p", text: "The box is carried in our vehicle and placed on a flat floor, in a hall, a house or outside under a shed. We check the cooling before we leave, and we give you a phone number to call if you have any doubt." },
//     { type: "h", text: "How long can it be used?" },
//     { type: "p", text: "It can be used for as long as the family needs. Rent is taken for the days used, so you only pay for what you use. Please call us to know the current rate." },
//     { type: "h", text: "Freezer box or mortuary room?" },
//     { type: "p", text: "If the family wants to keep the body at home or in a hall for visitors to pay last respects, a freezer box is the right choice. If there is no space, or if the family wants the body to stay at a separate place until the funeral, a mortuary room is better. We provide both, and we will help you decide." },
//     { type: "h", text: "Flower decoration" },
//     { type: "p", text: "On request, the box can be decorated with flowers and garlands, so that the place looks peaceful and respectful for the visitors." },
//   ],
//   "outstation-body-transportation-guide": [
//     { type: "h", text: "Planning the trip" },
//     { type: "p", text: "Tell us the pick-up place, the destination and the time you would like to reach. We will tell you how long the journey will take and plan any stops. For long routes, we keep the freezer box running all the way." },
//     { type: "h", text: "Who can travel along?" },
//     { type: "p", text: "Usually one or two family members can travel in the same vehicle. Others can follow in a separate car or bus. Tell us the number of people so that we can suggest the right arrangement." },
//     { type: "h", text: "At the destination" },
//     { type: "p", text: "We take the body to the house, hall or burial ground as the family wishes. If a freezer box is needed at the native place for the next day, we can arrange it with the same trip." },
//     { type: "h", text: "Things to keep ready" },
//     { type: "ul", items: ["A few copies of the death certificate", "ID proofs of the family member who will travel", "Phone numbers of relatives at the destination", "Instructions about where to go at the destination"] },
//   ],
//   "last-rites-hindu-muslim-christian": [
//     { type: "h", text: "What we do not do" },
//     { type: "p", text: "We do not tell a family how a ceremony should be done. Your elders, priest, maulvi or pastor decide that. We only provide what is needed and make sure everything arrives on time." },
//     { type: "h", text: "Vehicles and travel" },
//     { type: "p", text: "A hearse or ambulance can carry the body, and a bus can carry relatives and friends to the burial ground, crematorium or church. Booking both together keeps the timing simple." },
//     { type: "h", text: "Materials" },
//     { type: "p", text: "Flowers, garlands, cloth, wood and other items can be delivered to your house. Give us your list and we will bring the items, so that nobody has to go shopping on the day of the funeral." },
//     { type: "h", text: "Timing" },
//     { type: "p", text: "Many ceremonies have a fixed time. We plan the vehicle and materials around that time, and our team reaches early so that the family does not wait." },
//   ],
//   "embalming-explained": [
//     { type: "h", text: "What happens during embalming?" },
//     { type: "p", text: "Trained staff clean the body and use a preserving process that slows down natural changes. The body is then dressed and kept in cold storage or sent to the family. The whole process is done in clean conditions and with respect." },
//     { type: "h", text: "Questions to ask before you decide" },
//     { type: "ul", items: ["How many days will pass before the funeral?", "Will the body travel a long distance?", "Is cold storage in a freezer box or mortuary room enough?", "Does our family tradition allow embalming?"] },
//     { type: "h", text: "Alternatives" },
//     { type: "p", text: "For one or two days, a freezer box or a mortuary room cabinet is often enough. Embalming is for longer waiting times and long journeys. We will always tell you honestly if it is not needed." },
//   ],
//   "pet-cremation-a-respectful-goodbye": [
//     { type: "h", text: "What to do first" },
//     { type: "p", text: "Wrap your pet gently in a clean cloth and keep it in a cool place until our team arrives. If your pet died at a clinic, tell the clinic that you will arrange the cremation yourself." },
//     { type: "h", text: "Saying goodbye" },
//     { type: "p", text: "Some families like to say a few words, place flowers or keep a small memory such as a collar. Tell us your wishes when you call and we will try to follow them." },
//     { type: "h", text: "Taking care of children" },
//     { type: "p", text: "Children feel the loss of a pet deeply. Speak to them honestly and gently, and let them take part in the goodbye if they wish." },
//   ],
// };

// const RAW_WITH_EXTRA = RAW_BLOGS.map((p) => ({ ...p, content: [...p.content, ...(EXTRA[p.slug] || [])] }));
// export const BLOGS = RAW_WITH_EXTRA;

// export const formatDate = (iso) =>
//   new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
