import {
  Droplets,
  Factory,
  Flame,
  Landmark,
  Leaf,
  Maximize2,
  Recycle,
  Route,
  ShieldCheck,
  Trees,
  Waves,
  Wifi,
  Zap,
} from "lucide-react";

export function DynamicIcon({
  name,
  size = 18,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  switch (name) {
    case "droplets":
      return <Droplets size={size} className={className} />;
    case "factory":
      return <Factory size={size} className={className} />;
    case "flame":
      return <Flame size={size} className={className} />;
    case "landmark":
      return <Landmark size={size} className={className} />;
    case "maximize":
      return <Maximize2 size={size} className={className} />;
    case "recycle":
      return <Recycle size={size} className={className} />;
    case "route":
      return <Route size={size} className={className} />;
    case "shield":
      return <ShieldCheck size={size} className={className} />;
    case "trees":
      return <Trees size={size} className={className} />;
    case "waves":
      return <Waves size={size} className={className} />;
    case "wifi":
      return <Wifi size={size} className={className} />;
    case "zap":
      return <Zap size={size} className={className} />;
    default:
      return <Leaf size={size} className={className} />;
  }
}
