import { useEffect } from "react";

const BASE = "MortuaryServices";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | Freezer Box, Ambulance & Funeral Services in Hyderabad`;
  }, [title]);
}
