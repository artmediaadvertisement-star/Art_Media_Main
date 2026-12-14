import "server-only";
import { cache } from "react";
import { portfolio } from "@/data/portfolio";
import { galleryImages } from "./galleryContent";

export const portfolioEntries = cache(async () => [...await galleryImages(), ...portfolio]);
