// GENERADO por scripts/build-icons.mjs — no editar a mano.
import type { SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Tamaño en px. Por defecto 24 (token --size-icon-lg). */
  size?: number | string;
  /** Texto accesible. Sin título el icono es decorativo (aria-hidden). */
  title?: string;
}

function Svg({ size = 24, title, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export const AcneIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="12" r="9" /><path d="M9 10h.01M15 10h.01" strokeWidth="2" /><path d="M10.5 16.5h3" /><circle cx="7.25" cy="13.75" r=".9" /><circle cx="16.75" cy="13.25" r=".9" /><circle cx="17.25" cy="16.25" r=".6" /><circle cx="13.5" cy="6.25" r=".6" /></Svg>
);

export const ArrowLeftIcon = (props: IconProps) => (
  <Svg {...props}><path d="M19 12H5" /><path d="M11 6l-6 6 6 6" /></Svg>
);

export const BellIcon = (props: IconProps) => (
  <Svg {...props}><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" /><path d="M10 20a2 2 0 0 0 4 0" /></Svg>
);

export const BodyLotionIcon = (props: IconProps) => (
  <Svg {...props}><rect x="9" y="2.5" width="6" height="3" rx="1" /><path d="M7.5 5.5h9L17.5 8v11a2.5 2.5 0 0 1-2.5 2.5H9A2.5 2.5 0 0 1 6.5 19V8Z" /><path d="M12 11.5c.9 1 1.4 1.75 1.4 2.4a1.4 1.4 0 0 1-2.8 0c0-.65.5-1.4 1.4-2.4Z" /></Svg>
);

export const BodyIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="4" r="2" /><path d="M9 8h6c.5 2-.5 3.5-1.75 4.5 1.5 1 2.25 2.5 1.75 4.5H9c-.5-2 .25-3.5 1.75-4.5C9.5 11.5 8.5 10 9 8Z" /><path d="M10.5 17v4.5M13.5 17v4.5" /><path d="M9 8.5 6.5 13M15 8.5l2.5 4.5" /></Svg>
);

export const CalendarIcon = (props: IconProps) => (
  <Svg {...props}><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" strokeWidth="2" /></Svg>
);

export const CameraIcon = (props: IconProps) => (
  <Svg {...props}><path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V9a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13.5" r="3.5" /></Svg>
);

export const CleanserFoamIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="9" cy="14" r="5" /><circle cx="16.5" cy="7.5" r="3.5" /><circle cx="17.5" cy="16.5" r="2" /><path d="M7 12.5a2 2 0 0 1 1.5-1.5" /></Svg>
);

export const ClockIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>
);

export const CopyIcon = (props: IconProps) => (
  <Svg {...props}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></Svg>
);

export const CottonPadIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="5" stroke-dasharray="1.5 2.5" /></Svg>
);

export const CreamJarIcon = (props: IconProps) => (
  <Svg {...props}><rect x="4" y="5" width="16" height="4" rx="1.5" /><path d="M5 9v8.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V9" /><path d="M9.5 14h5" /></Svg>
);

export const DarkCirclesIcon = (props: IconProps) => (
  <Svg {...props}><path d="M3 10c2.5-3.5 5.5-5 9-5s6.5 1.5 9 5c-2.5 3.5-5.5 5-9 5s-6.5-1.5-9-5Z" /><circle cx="12" cy="10" r="2.25" /><path d="M6 17.5c3.5 2 8.5 2 12 0" /><path d="M8.5 20.25c2.3.9 4.7.9 7 0" /></Svg>
);

export const DropperIcon = (props: IconProps) => (
  <Svg {...props}><path d="m12.5 6.5 5 5" /><path d="M14.5 8.5 17.4 5.6a2.12 2.12 0 0 1 3 3l-2.9 2.9" /><path d="M16 10 8.5 17.5l-2.75.75.75-2.75L14 8" /><path d="M5.25 19.25c.9 1 1.25 1.6 1.25 2a1.25 1.25 0 0 1-2.5 0c0-.4.35-1 1.25-2Z" /></Svg>
);

export const EditIcon = (props: IconProps) => (
  <Svg {...props}><path d="M4 20v-3.5L15.5 5a2.1 2.1 0 0 1 3 3L7 19.5H4z" /><path d="M13.5 7l3.5 3.5" /></Svg>
);

export const EyePatchIcon = (props: IconProps) => (
  <Svg {...props}><path d="M6 6.5c3.5 2.5 8.5 2.5 12 0" /><path d="M8 8.5 7.2 9.8M12 9.3v1.5M16 8.5l.8 1.3" /><path d="M4.5 13c4.5 2 10.5 2 15 0 0 4-3.4 6.5-7.5 6.5S4.5 17 4.5 13Z" /></Svg>
);

export const EyeIcon = (props: IconProps) => (
  <Svg {...props}><path d="M2.5 12c2.5-4 5.7-6 9.5-6s7 2 9.5 6c-2.5 4-5.7 6-9.5 6s-7-2-9.5-6Z" /><circle cx="12" cy="12" r="3" /></Svg>
);

export const FaceHappyIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="12" r="9" /><path d="M9 10h.01M15 10h.01" strokeWidth="2" /><path d="M8.5 13.5a3.5 3.5 0 0 0 7 0Z" /></Svg>
);

export const FaceRelaxIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="12" r="9" /><path d="M8 10.5c.6-.7 1.4-.7 2 0M14 10.5c.6-.7 1.4-.7 2 0" /><path d="M9.5 15c1.4 1.2 3.6 1.2 5 0" /></Svg>
);

export const FaceRollerIcon = (props: IconProps) => (
  <Svg {...props}><rect x="4" y="3" width="10" height="4.5" rx="2.25" /><path d="M14 5.25h1.5A1.5 1.5 0 0 1 17 6.75V10a1.5 1.5 0 0 1-1.5 1.5H12V14" /><rect x="10.5" y="14" width="3" height="7" rx="1.5" /></Svg>
);

export const FaceSadIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="12" r="9" /><path d="M9 10h.01M15 10h.01" strokeWidth="2" /><path d="M9.5 16.5c1.4-1.2 3.6-1.2 5 0" /></Svg>
);

export const FaceTiredIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="12" r="9" /><path d="M8 10.5c.6.7 1.4.7 2 0M14 10.5c.6.7 1.4.7 2 0" /><circle cx="12" cy="15.5" r="1" /></Svg>
);

export const FavoriteIcon = (props: IconProps) => (
  <Svg {...props}><path d="M12 20s-8-4.8-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.2 12 20 12 20Z" /></Svg>
);

export const FilterIcon = (props: IconProps) => (
  <Svg {...props}><path d="M4 5h16l-6 8v5l-4 2v-7z" /></Svg>
);

export const GlowIcon = (props: IconProps) => (
  <Svg {...props}><path d="M10 3.5c.5 3.6 2.4 5.5 6 6-3.6.5-5.5 2.4-6 6-.5-3.6-2.4-5.5-6-6 3.6-.5 5.5-2.4 6-6Z" /><path d="M18 14c.25 1.6 1 2.35 2.5 2.5-1.5.25-2.25 1-2.5 2.5-.25-1.5-1-2.25-2.5-2.5 1.5-.15 2.25-.9 2.5-2.5Z" /></Svg>
);

export const GuaShaIcon = (props: IconProps) => (
  <Svg {...props}><path d="M4.5 15c0-5.5 3.5-10.5 9-10.5 3.7 0 6 2.4 6 5 0 2-1.4 3.2-3 3.2-1.1 0-1.7.6-1.7 1.6 0 3.2-2.6 5.7-5.6 5.7C6.3 20 4.5 18 4.5 15Z" /><circle cx="14.5" cy="8.5" r="1" /></Svg>
);

export const HairIcon = (props: IconProps) => (
  <Svg {...props}><path d="M7 3c-2 4 2 6 0 10s2 6 0 8M12 3c-2 4 2 6 0 10s2 6 0 8M17 3c-2 4 2 6 0 10s2 6 0 8" /></Svg>
);

export const HandCareIcon = (props: IconProps) => (
  <Svg {...props}><path d="M3.5 14H6l3.5 1.5h3a1.5 1.5 0 0 1 0 3H9.5" /><path d="m13.5 17.5 4-1.75a1.5 1.5 0 0 1 1.5 2.6L13 21.25H3.5" /><path d="M14 3s-2.5 2.8-2.5 4.5a2.5 2.5 0 0 0 5 0C16.5 5.8 14 3 14 3Z" /></Svg>
);

export const HelpIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6" /><path d="M12 17h.01" /></Svg>
);

export const HomeIcon = (props: IconProps) => (
  <Svg {...props}><path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-5H9v5H5.5A1.5 1.5 0 0 1 4 19Z" /></Svg>
);

export const HydrationIcon = (props: IconProps) => (
  <Svg {...props}><path d="M12 3s-6 6.5-6 11a6 6 0 0 0 12 0c0-4.5-6-11-6-11Z" /><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" /></Svg>
);

export const LipBalmIcon = (props: IconProps) => (
  <Svg {...props}><rect x="8" y="12" width="8" height="9" rx="1.5" /><path d="M10 12V7.5a2 2 0 0 1 4 0V12" /><path d="M8 15h8" /></Svg>
);

export const LipsIcon = (props: IconProps) => (
  <Svg {...props}><path d="M2.5 12c3-3.5 5.5-5 7.5-4 1 .5 1.5.5 2 .5s1 0 2-.5c2-1 4.5.5 7.5 4-3 3.5-6 5-9.5 5s-6.5-1.5-9.5-5Z" /><path d="M2.5 12c3 .8 6 1 9.5 0s6.5-.8 9.5 0" /></Svg>
);

export const LockIcon = (props: IconProps) => (
  <Svg {...props}><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></Svg>
);

export const LogoutIcon = (props: IconProps) => (
  <Svg {...props}><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" /><path d="M14 8l4 4-4 4" /><path d="M18 12H9" /></Svg>
);

export const MailIcon = (props: IconProps) => (
  <Svg {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Svg>
);

export const MapPinIcon = (props: IconProps) => (
  <Svg {...props}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></Svg>
);

export const MenuIcon = (props: IconProps) => (
  <Svg {...props}><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></Svg>
);

export const MirrorIcon = (props: IconProps) => (
  <Svg {...props}><ellipse cx="12" cy="8.5" rx="5.5" ry="6" /><path d="M9.75 7a2.6 2.6 0 0 1 1.75-1.9" /><path d="M12 14.5v1.25" /><rect x="10.75" y="15.75" width="2.5" height="5.5" rx="1.25" /></Svg>
);

export const MistIcon = (props: IconProps) => (
  <Svg {...props}><rect x="5" y="11" width="8" height="10" rx="2" /><path d="M7 11V8.5h4V11" /><path d="M7.5 8.5V6h4.5v2.5" /><path d="M15.5 6h.01M18 4.5h.01M18 7.5h.01M20.5 6h.01M15.5 9h.01" strokeWidth="2" /></Svg>
);

export const MoreHorizontalIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="6" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="18" cy="12" r="1" /></Svg>
);

export const MoreVerticalIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="6" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="18" r="1" /></Svg>
);

export const NaturalIcon = (props: IconProps) => (
  <Svg {...props}><path d="M6 18C5 10 10 4.5 19.5 4.5 19.5 13 15 19 6 18Z" /><path d="M4 20c3.5-4.5 7-8 11-11" /></Svg>
);

export const NeckIcon = (props: IconProps) => (
  <Svg {...props}><ellipse cx="12" cy="7" rx="3.75" ry="4.25" /><path d="M9.75 10.5V15M14.25 10.5V15" /><path d="M9.75 15c-3 .4-5.25 2-5.25 6M14.25 15c3 .4 5.25 2 5.25 6" /><path d="M10.75 13h2.5" /></Svg>
);

export const NightRoutineIcon = (props: IconProps) => (
  <Svg {...props}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /><path d="M16.5 3.5v3M15 5h3" /></Svg>
);

export const NutritionIcon = (props: IconProps) => (
  <Svg {...props}><path d="M12 7.5c-1.5-1-4-1-5.5.5S4.5 13 6 16.5 9.5 21 12 20c2.5 1 4.5-.5 6-3.5s1-7-.5-8.5-4-1.5-5.5-.5Z" /><path d="M12 7.5c0-2 1-3.5 2.5-4.5" /></Svg>
);

export const PhoneIcon = (props: IconProps) => (
  <Svg {...props}><path d="M6.6 3h3l1.5 4-2 1.5a11 11 0 0 0 6.4 6.4l1.5-2 4 1.5v3a2 2 0 0 1-2 2A17 17 0 0 1 4.6 5a2 2 0 0 1 2-2z" /></Svg>
);

export const ProgressIcon = (props: IconProps) => (
  <Svg {...props}><path d="M3.5 20.5h17" /><path d="M6.5 17v-4M11 17V8M15.5 17v-6M20 17V5" /></Svg>
);

export const PumpBottleIcon = (props: IconProps) => (
  <Svg {...props}><path d="M12 7V4" /><path d="M9 4h6.5a1 1 0 0 1 1 1" /><rect x="9.5" y="7" width="5" height="2.5" rx=".75" /><rect x="7" y="9.5" width="10" height="11.5" rx="2.5" /><path d="M10 14h4M10 16.5h4" /></Svg>
);

export const RednessIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="12" r="9" /><path d="M9 10h.01M15 10h.01" strokeWidth="2" /><path d="M10.5 16h3" /><path d="m6.5 13.75 1-1M8 14.75l1-1M15 13.75l1-1M16.5 14.75l1-1" /></Svg>
);

export const RefreshIcon = (props: IconProps) => (
  <Svg {...props}><path d="M20 12a8 8 0 1 1-2.3-5.7" /><path d="M20 4v4h-4" /></Svg>
);

export const ReminderIcon = (props: IconProps) => (
  <Svg {...props}><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15Z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></Svg>
);

export const RoutineIcon = (props: IconProps) => (
  <Svg {...props}><rect x="5" y="4" width="14" height="17" rx="2" /><rect x="9" y="2.5" width="6" height="3" rx="1" /><path d="m8.5 11 1.2 1.2L12 10M8.5 16l1.2 1.2L12 15" /><path d="M14.5 11h1.5M14.5 16h1.5" /></Svg>
);

export const ScrubIcon = (props: IconProps) => (
  <Svg {...props}><path d="M5 11h14v6.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 17.5Z" /><path d="M4 11h16" /><path d="M8 7h.01M11 5h.01M14.5 7h.01M17 4.5h.01M12 8.5h.01M7 3.5h.01" strokeWidth="2" /><path d="M9.5 15h5" /></Svg>
);

export const SearchIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="11" cy="11" r="7" /><path d="m16 16 4.5 4.5" /></Svg>
);

export const SendIcon = (props: IconProps) => (
  <Svg {...props}><path d="M21 3L10 14" /><path d="M21 3l-7 18-4-7-7-4z" /></Svg>
);

export const SerumIcon = (props: IconProps) => (
  <Svg {...props}><path d="M10.5 6V4.25a1.5 1.5 0 0 1 3 0V6" /><rect x="9" y="6" width="6" height="2.5" rx=".75" /><path d="M9.5 8.5 7.6 10.6A3 3 0 0 0 7 12.4V19a2.25 2.25 0 0 0 2.25 2.25h5.5A2.25 2.25 0 0 0 17 19v-6.6a3 3 0 0 0-.6-1.8L14.5 8.5" /><path d="M12 14.5c.9 1 1.4 1.75 1.4 2.4a1.4 1.4 0 0 1-2.8 0c0-.65.5-1.4 1.4-2.4Z" /></Svg>
);

export const SettingsIcon = (props: IconProps) => (
  <Svg {...props}><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></Svg>
);

export const ShampooIcon = (props: IconProps) => (
  <Svg {...props}><rect x="8.5" y="2.75" width="5" height="3.25" rx="1" /><rect x="6.5" y="6" width="9" height="15" rx="2.5" /><path d="M9.25 12.5h3.5M9.25 15h3.5" /><circle cx="19" cy="8" r="1.75" /><circle cx="19.5" cy="12.75" r="1" /></Svg>
);

export const ShareIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="M8.2 10.9l7.6-4.5" /><path d="M8.2 13.1l7.6 4.5" /></Svg>
);

export const SheetMaskIcon = (props: IconProps) => (
  <Svg {...props}><path d="M12 3c-4 0-7 2.7-7 7.5 0 4.6 3 9.5 7 9.5s7-4.9 7-9.5C19 5.7 16 3 12 3Z" /><path d="M8.5 10.5h2M13.5 10.5h2" /><path d="M10.5 16h3" /></Svg>
);

export const ShoppingBagIcon = (props: IconProps) => (
  <Svg {...props}><path d="M5 8h14l-1 12.5H6Z" /><path d="M9 10V6.5a3 3 0 0 1 6 0V10" /></Svg>
);

export const SkinAnalysisIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /><path d="M8.5 9h.01M12 8h.01M11.5 12h.01M8.5 12.5h.01" strokeWidth="2" /></Svg>
);

export const SkinCombinationIcon = (props: IconProps) => (
  <Svg {...props}><rect x="3.5" y="3.5" width="17" height="17" rx="3.5" /><path d="M4.75 19.25 19.25 4.75" /><path d="M8.5 6.5s-1.75 1.9-1.75 3.1a1.75 1.75 0 0 0 3.5 0c0-1.2-1.75-3.1-1.75-3.1Z" /><path d="m13 17.5 1.5-2.5 2 .5 1.5-2.5" /></Svg>
);

export const SkinDryIcon = (props: IconProps) => (
  <Svg {...props}><rect x="3.5" y="3.5" width="17" height="17" rx="3.5" /><path d="M3.5 11 7.5 10l2.5 2.5 3.5-1.5 2.5 2.5 4.5-.5" /><path d="m10 12.5-1 3.5 1.5 4.5" /><path d="m13.5 11 .5-3.5-2-4" /><path d="m16 13.5 1 3" /></Svg>
);

export const SkinNormalIcon = (props: IconProps) => (
  <Svg {...props}><rect x="3.5" y="3.5" width="17" height="17" rx="3.5" /><path d="M7 10.5c1.7-1.3 3.3-1.3 5 0s3.3 1.3 5 0M7 14.5c1.7-1.3 3.3-1.3 5 0s3.3 1.3 5 0" /></Svg>
);

export const SkinOilyIcon = (props: IconProps) => (
  <Svg {...props}><rect x="3.5" y="3.5" width="17" height="17" rx="3.5" /><path d="M9 7.5s-2 2.2-2 3.6a2 2 0 0 0 4 0C11 9.7 9 7.5 9 7.5Z" /><path d="M15 11.5s-2 2.2-2 3.6a2 2 0 0 0 4 0c0-1.4-2-3.6-2-3.6Z" /></Svg>
);

export const SkinSensitiveIcon = (props: IconProps) => (
  <Svg {...props}><rect x="3.5" y="3.5" width="17" height="17" rx="3.5" /><path d="M12 16.5s-4-2.4-4-5.1A2.1 2.1 0 0 1 12 10a2.1 2.1 0 0 1 4 1.4c0 2.7-4 5.1-4 5.1Z" /></Svg>
);

export const SpfShieldIcon = (props: IconProps) => (
  <Svg {...props}><path d="M12 3 5 5.5V11c0 4.5 3 8 7 10 4-2 7-5.5 7-10V5.5Z" /><circle cx="12" cy="11.5" r="1.9" /><path d="M15.40 11.50L16.40 11.50M14.40 13.90L15.11 14.61M12.00 14.90L12.00 15.90M9.60 13.90L8.89 14.61M8.60 11.50L7.60 11.50M9.60 9.10L8.89 8.39M12.00 8.10L12.00 7.10M14.40 9.10L15.11 8.39" /></Svg>
);

export const StarIcon = (props: IconProps) => (
  <Svg {...props}><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></Svg>
);

export const SunIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></Svg>
);

export const TrashIcon = (props: IconProps) => (
  <Svg {...props}><path d="M4 7h16" /><path d="M9 7V4h6v3" /><path d="M6 7l1 13h10l1-13" /><path d="M10 11v6" /><path d="M14 11v6" /></Svg>
);

export const TubeIcon = (props: IconProps) => (
  <Svg {...props}><path d="M6 3h12" /><path d="M7 3.5 8.2 17h7.6L17 3.5" /><path d="M9.5 17v2.5a1.5 1.5 0 0 0 1.5 1.5h2a1.5 1.5 0 0 0 1.5-1.5V17" /><path d="M10.5 8h3" /></Svg>
);

export const UploadIcon = (props: IconProps) => (
  <Svg {...props}><path d="M12 15V4" /><path d="M7 9l5-5 5 5" /><path d="M5 15v4h14v-4" /></Svg>
);

export const UserIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c.8-3.8 3.8-6 7.5-6s6.7 2.2 7.5 6" /></Svg>
);

export const WaterIntakeIcon = (props: IconProps) => (
  <Svg {...props}><path d="M6 3.5h12l-1.5 16a1.5 1.5 0 0 1-1.5 1.5H9a1.5 1.5 0 0 1-1.5-1.5Z" /><path d="M6.6 10c1.8-.8 3.6-.8 5.4 0s3.6.8 5.4 0" /></Svg>
);

export const WrinklesIcon = (props: IconProps) => (
  <Svg {...props}><circle cx="12" cy="12" r="9" /><path d="M8.5 6.75c1.2-.6 2.3-.6 3.5 0s2.3.6 3.5 0M9 9.25c1-.5 2-.5 3 0s2 .5 3 0" /><path d="M9 12.5h.01M15 12.5h.01" strokeWidth="2" /><path d="M10 16.25c1.2.8 2.8.8 4 0" /><path d="M5.5 12.5 4 12M5.75 14.25 4.5 15" /></Svg>
);
