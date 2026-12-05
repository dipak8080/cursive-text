export type StyleName =
  | 'cursive'
  | 'boldCursive'
  | 'cursiveHearts'
  | 'cursiveFlowers'
  | 'boldCursiveSparkles'
  | 'underlinedCursive'
  | 'strikeCursive'
  | 'spacedCursive';

export declare const styles: Record<StyleName, (text: string) => string>;
export declare function toCursive(text: string, options?: { bold?: boolean }): string;
export declare function toPlain(text: string): string;
export declare function allStyles(text: string): Record<StyleName, string>;
export default toCursive;
