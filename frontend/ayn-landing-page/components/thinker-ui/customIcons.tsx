import type { LucideIcon } from 'lucide-react';

/**
 * Hand-drawn glyphs for the few components the stock set renders ambiguously at 15px.
 * Same contract as the lucide icons they replace: 24x24 grid, no fill, currentColor,
 * round caps and joins, stroke weight from the call site (1.7 in the tree).
 */
type IconProps = {
  size?: number;
  strokeWidth?: number;
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
};

function Glyph({ size = 24, strokeWidth = 2, className, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={rest['aria-hidden']}
    >
      {children}
    </svg>
  );
}

/** A switch: pill with the thumb parked at the right edge, so it cannot read as an eye. */
export const SwitchGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="3" y="7" width="18" height="10" rx="5" />
    <circle cx="16" cy="12" r="2.7" fill="currentColor" stroke="none" />
  </Glyph>
)) as unknown as LucideIcon;

/** A dock: a bar along the bottom carrying three pips. */
export const DockGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="2.5" y="12.5" width="19" height="8" rx="4" />
    <circle cx="8" cy="16.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="16.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="16" cy="16.5" r="1" fill="currentColor" stroke="none" />
    <path d="M8.5 7.5h7" opacity="0.4" />
  </Glyph>
)) as unknown as LucideIcon;

/** Fanned cards: three sheets pivoting on the same base. */
export const CardFanGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="8.1" y="4.6" width="7.8" height="13.6" rx="2" transform="rotate(-24 12 18.2)" />
    <rect x="8.1" y="4.6" width="7.8" height="13.6" rx="2" />
    <rect x="8.1" y="4.6" width="7.8" height="13.6" rx="2" transform="rotate(24 12 18.2)" />
  </Glyph>
)) as unknown as LucideIcon;

/** Comparison: one frame split down the middle, with a mark on each side. */
export const CompareGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="3" y="4.5" width="18" height="15" rx="3" />
    <path d="M12 4.5v15" />
    <path d="M6.6 9h2.2M15.2 15h2.2" />
  </Glyph>
)) as unknown as LucideIcon;

/** Detail surface: a card with a second sheet laid over its corner. */
export const DetailGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="3" y="3.5" width="12" height="12" rx="2.6" />
    <rect x="9" y="9" width="12" height="11.5" rx="2.6" />
  </Glyph>
)) as unknown as LucideIcon;

/** Sliding tabs: a segmented track with the thumb moved off centre. */
export const SlidingTabsGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="3" y="5" width="18" height="7" rx="3.5" />
    <path d="M9.4 8.5H18" />
    <path d="M3 8.5h2.6" opacity="0.45" />
    <path d="M7.5 17.5h9" />
    <path d="M13.6 15.4 15.7 17.5l-2.1 2.1" />
  </Glyph>
)) as unknown as LucideIcon;

/** Choice cards: two stacked option rows, the chosen one carrying a filled dot. */
export const ChoiceCardsGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="2.8" y="5.4" width="8.4" height="13.2" rx="2.8" />
    <rect x="12.8" y="5.4" width="8.4" height="13.2" rx="2.8" />
    <circle cx="7" cy="12" r="1.7" fill="currentColor" stroke="none" />
  </Glyph>
)) as unknown as LucideIcon;

/** Tabs: an active tab filled above a panel that is open at the top. */
export const TabsGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="4" y="5.2" width="5.6" height="2.4" rx="1.2" fill="currentColor" stroke="none" />
    <path d="M11.8 6.4h4.2M18 6.4h2.4" />
    <path d="M3.5 9.4v7.1a2.2 2.2 0 0 0 2.2 2.2h12.6a2.2 2.2 0 0 0 2.2-2.2V9.4" />
  </Glyph>
)) as unknown as LucideIcon;

/** Dialog: a surface with its own close mark, so it cannot read as a plain window. */
export const DialogGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="3" y="4.5" width="18" height="15" rx="3.2" />
    <path d="M14.4 9.1l2.6 2.6M17 9.1l-2.6 2.6" />
    <path d="M6.6 14.4h5.4" opacity="0.45" />
  </Glyph>
)) as unknown as LucideIcon;

/** Calendar: hanger ticks over a surface of day dots, with no header band. */
export const CalendarGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="3.4" y="5.4" width="17.2" height="14.2" rx="3" />
    <path d="M7.9 3.2v3.6M16.1 3.2v3.6" />
    <circle cx="8.5" cy="13" r="1.05" fill="currentColor" stroke="none" />
    <circle cx="12" cy="13" r="1.05" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="13" r="1.05" fill="currentColor" stroke="none" />
  </Glyph>
)) as unknown as LucideIcon;

/** Popover: a bubble anchored above its trigger by an arrow pointing up. */
export const PopoverGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <path d="M9.3 9.2 12 5.4l2.7 3.8" />
    <rect x="3" y="9.2" width="18" height="10.4" rx="3.2" />
  </Glyph>
)) as unknown as LucideIcon;

/** Tooltip: a small pill with a tail, the smallest surface in the set. */
export const TooltipGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="3.5" y="5.2" width="17" height="7.6" rx="3.8" />
    <path d="M9.4 12.8 12 16.6l2.6-3.8" />
  </Glyph>
)) as unknown as LucideIcon;

/** Data table: three record rows, each a rounded bar, never a grid. */
export const DataTableGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="3" y="4.4" width="18" height="4.2" rx="2.1" />
    <rect x="3" y="9.9" width="18" height="4.2" rx="2.1" />
    <rect x="3" y="15.4" width="18" height="4.2" rx="2.1" />
    <path d="M6.6 6.5h1.6M6.6 12h1.6M6.6 17.5h1.6" opacity="0.5" />
  </Glyph>
)) as unknown as LucideIcon;

/** Notice: a banner carrying a marker and two lines of message. */
export const NoticeGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <rect x="3" y="5" width="18" height="14" rx="3.6" />
    <circle cx="7.6" cy="12" r="1.15" fill="currentColor" stroke="none" />
    <path d="M10.8 10h6.4M10.8 14h4.4" />
  </Glyph>
)) as unknown as LucideIcon;

/** Confirmation: a shield, the surface that asks before something irreversible. */
export const ConfirmGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <path d="M12 3.4 19.2 6v5.4c0 4.3-2.9 7.6-7.2 9.2-4.3-1.6-7.2-4.9-7.2-9.2V6z" />
    <path d="M8.9 11.8 11.3 14.2l4-4.2" />
  </Glyph>
)) as unknown as LucideIcon;

/** Stepper: a plus over a minus, the two moves a quantity control makes. */
export const StepperGlyph: LucideIcon = ((p: IconProps) => (
  <Glyph {...p}>
    <path d="M8.6 7.4h6.8M12 4v6.8" />
    <path d="M8.6 16.6h6.8" />
  </Glyph>
)) as unknown as LucideIcon;
