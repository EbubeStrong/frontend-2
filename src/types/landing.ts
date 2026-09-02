export type LandingOverlayProps = {
  /** Automatically play the opening animation on mount (used on /selectCountry). */
  autoOpen?: boolean;
  /** Called once the panels have slid away. */
  onComplete?: () => void;
};
