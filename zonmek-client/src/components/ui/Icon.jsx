import {
  Wheat, Factory, ChefHat, Store, GraduationCap, Landmark, UtensilsCrossed, Building2, Hospital, Hotel,
  Sparkles, Users, Clock, Truck, BadgeCheck, HandCoins, ShieldCheck, FlaskConical, Timer, Flame,
  Leaf, Heart, Award, Thermometer, Package, CheckCircle2, Croissant, Sandwich, Soup, Star,
} from 'lucide-react';

/** Yönetim panelinden adıyla seçilebilen ikonlar */
export const ICONS = {
  Wheat, Factory, ChefHat, Store, GraduationCap, Landmark, UtensilsCrossed, Building2, Hospital, Hotel,
  Sparkles, Users, Clock, Truck, BadgeCheck, HandCoins, ShieldCheck, FlaskConical, Timer, Flame,
  Leaf, Heart, Award, Thermometer, Package, CheckCircle2, Croissant, Sandwich, Soup, Star,
};

export default function Icon({ name, ...props }) {
  const C = ICONS[name] || Sparkles;
  return <C aria-hidden="true" {...props} />;
}
