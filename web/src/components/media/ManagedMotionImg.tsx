"use client";
import { motion, type HTMLMotionProps } from "framer-motion";
import { useSiteImage } from "./ManagedMedia";
export function ManagedMotionImg({src,alt,onError,srcSet,...props}:HTMLMotionProps<"img">) {
  const image=useSiteImage(typeof src==="string"?src:"");
  return <motion.img {...props} src={image.src||src} alt={image.replaced&&image.alt!==null?image.alt:alt} srcSet={image.replaced?undefined:srcSet}
    onError={e=>{if(image.replaced)image.fail();else onError?.(e);}}/>;
}
