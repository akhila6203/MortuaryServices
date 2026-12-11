import funeralImg from "../assets/images/funeral-flowers.jpg";
import ambulanceImg from "../assets/images/ambulance.jpg";
import freezerDisplay from "../assets/images/freezer-display.jpg";
import cabinet1 from "../assets/images/mortuary-cabinet-1.jpg";
import cabinet2 from "../assets/images/mortuary-cabinet-2.jpg";
import cabinet3 from "../assets/images/mortuary-cabinet-3.jpg";
import freezer1 from "../assets/images/freezer-box-1.jpg";
import freezer2 from "../assets/images/freezer-box-2.jpg";
import freezer3 from "../assets/images/freezer-box-3.jpg";
import freezer4 from "../assets/images/freezer-box-4.jpg";
import freezer5 from "../assets/images/freezer-box-5.jpg";
import act1 from "../assets/images/activity-body-storage-1.jpg";
import act2 from "../assets/images/activity-body-storage-2.jpg";
import act3 from "../assets/images/activity-body-storage-3.jpg";
import act4 from "../assets/images/activity-body-storage-4.jpg";
import actRoom from "../assets/images/activity-mortuary-room.jpg";
import actStaff from "../assets/images/activity-mortuary-staff.jpg";

// Add a new photo: import it above, then add one line below.
// category must be one of GALLERY_FILTERS (except "All").
export const GALLERY_FILTERS = ["All", "Freezer Box", "Cold Storage", "Ambulance", "Funeral", "Our Activities"];

export const GALLERY = [
  { id: 1, src: funeralImg, title: "Freezer box with flower decoration", category: "Funeral" },
  { id: 2, src: freezerDisplay, title: "Freezer boxes ready for delivery", category: "Freezer Box" },
  { id: 3, src: ambulanceImg, title: "Our ambulance", category: "Ambulance" },
  { id: 4, src: cabinet1, title: "Cold storage cabinets", category: "Cold Storage" },
  { id: 5, src: actStaff, title: "Our staff handling the mortuary cabinet", category: "Our Activities" },
  { id: 6, src: freezer1, title: "Stainless steel freezer box", category: "Freezer Box" },
  { id: 7, src: act1, title: "Body shifted into cold storage with care", category: "Our Activities" },
  { id: 8, src: freezer2, title: "Glass top freezer box", category: "Freezer Box" },
  { id: 9, src: cabinet2, title: "Stainless steel storage cabinet", category: "Cold Storage" },
  { id: 10, src: act2, title: "Body kept in a single cold storage unit", category: "Our Activities" },
  { id: 11, src: freezer3, title: "Premium lighted freezer box", category: "Freezer Box" },
  { id: 12, src: actRoom, title: "Cold storage cabinet in use", category: "Our Activities" },
  { id: 13, src: freezer4, title: "Golden finish freezer box", category: "Freezer Box" },
  { id: 14, src: cabinet3, title: "Four door cold storage cabinet", category: "Cold Storage" },
  { id: 15, src: act3, title: "Cold storage unit with body kept for the family", category: "Our Activities" },
  { id: 16, src: freezer5, title: "Compact freezer box for home use", category: "Freezer Box" },
  { id: 17, src: act4, title: "Single cabinet cold storage in use", category: "Our Activities" },
];
