import { useTheme } from "@/hooks/useTheme";
import { Platform, StyleSheet, Text, type TextProps } from "react-native";

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?:
    // size scale
    | "xsmall"
    | "small"
    | "medium"
    | "default"
    | "large"
    | "xlarge"
    // bold, semi-bold, and italic variants
    | "xsmallBold"
    | "smallBold"
    | "mediumBold"
    | "defaultBold"
    | "largeBold"
    | "xlargeBold"
    | "xsmallSemiBold"
    | "smallSemiBold"
    | "mediumSemiBold"
    | "largeSemiBold"
    | "xlargeSemiBold"
    | "xsmallItalic"
    | "smallItalic"
    | "mediumItalic"
    | "defaultItalic"
    | "largeItalic"
    | "xlargeItalic"
    // low opacity (faded) variants
    | "xsmallFaded"
    | "smallFaded"
    | "mediumFaded"
    | "defaultFaded"
    | "largeFaded"
    | "xlargeFaded"
    // headings, links, and misc
    | "overline"
    | "caption"
    | "headline"
    | "display"
    | "defaultSmall"
    | "title"
    | "defaultSemiBold"
    | "subtitle"
    | "link"
    | "linkPrimary"
    | "code"
    | "price_font"
    | "medium_price_font"
    | "small_price_font"
    | "ButtonText";
};

export function ThemedText({
  style,
  lightColor = "#F5F5F7",
  darkColor = "#191919",
  type = "default",
  ...rest
}: ThemedTextProps) {
  // const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const { colors } = useTheme();
  const color = colors.text;

  return (
    <Text
      style={[{ color }, styles[type as keyof typeof styles], style]}
      {...rest}
    />
  );
}

export type PresetTextProps = Omit<ThemedTextProps, "type">;

export const XSmallText = (props: PresetTextProps) => (
  <ThemedText type="xsmall" {...props} />
);
export const SmallText = (props: PresetTextProps) => (
  <ThemedText type="small" {...props} />
);
export const MediumText = (props: PresetTextProps) => (
  <ThemedText type="medium" {...props} />
);
export const LargeText = (props: PresetTextProps) => (
  <ThemedText type="large" {...props} />
);
export const XLargeText = (props: PresetTextProps) => (
  <ThemedText type="xlarge" {...props} />
);

export const BoldText = (props: PresetTextProps) => (
  <ThemedText type="defaultBold" {...props} />
);
export const SemiBoldText = (props: PresetTextProps) => (
  <ThemedText type="defaultSemiBold" {...props} />
);
export const FadedText = (props: PresetTextProps) => (
  <ThemedText type="defaultFaded" {...props} />
);
export const ItalicText = (props: PresetTextProps) => (
  <ThemedText type="defaultItalic" {...props} />
);

export const OverlineText = (props: PresetTextProps) => (
  <ThemedText type="overline" {...props} />
);
export const CaptionText = (props: PresetTextProps) => (
  <ThemedText type="caption" {...props} />
);
export const HeadlineText = (props: PresetTextProps) => (
  <ThemedText type="headline" {...props} />
);
export const DisplayText = (props: PresetTextProps) => (
  <ThemedText type="display" {...props} />
);
export const TitleText = (props: PresetTextProps) => (
  <ThemedText type="title" {...props} />
);
export const SubtitleText = (props: PresetTextProps) => (
  <ThemedText type="subtitle" {...props} />
);

export const LinkText = (props: PresetTextProps) => (
  <ThemedText type="link" {...props} />
);
export const CodeText = (props: PresetTextProps) => (
  <ThemedText type="code" {...props} />
);
export const PriceText = (props: PresetTextProps) => (
  <ThemedText type="price_font" {...props} />
);

const styles = StyleSheet.create({
  // ---- size scale ----
  xsmall: {
    fontSize: 10,
    lineHeight: 14,
  },
  small: {
    fontSize: 12,
    lineHeight: 18,
  },
  medium: {
    fontSize: 14,
    lineHeight: 21,
  },
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  large: {
    fontSize: 20,
    lineHeight: 28,
  },
  xlarge: {
    fontSize: 24,
    lineHeight: 32,
  },

  // ---- bold, semi-bold, and italic variants ----
  xsmallBold: {
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "bold",
  },
  smallBold: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "bold",
  },
  mediumBold: {
    fontSize: 14,
    lineHeight: 21,
    fontWeight: "bold",
  },
  defaultBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "bold",
  },
  largeBold: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "bold",
  },
  xlargeBold: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "bold",
  },
  xsmallSemiBold: {
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "600",
  },
  smallSemiBold: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "600",
  },
  mediumSemiBold: {
    fontSize: 14,
    lineHeight: 21,
    fontWeight: "600",
  },
  largeSemiBold: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600",
  },
  xlargeSemiBold: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600",
  },
  xsmallItalic: {
    fontSize: 10,
    lineHeight: 14,
    fontStyle: "italic",
  },
  smallItalic: {
    fontSize: 12,
    lineHeight: 18,
    fontStyle: "italic",
  },
  mediumItalic: {
    fontSize: 14,
    lineHeight: 21,
    fontStyle: "italic",
  },
  defaultItalic: {
    fontSize: 16,
    lineHeight: 24,
    fontStyle: "italic",
  },
  largeItalic: {
    fontSize: 20,
    lineHeight: 28,
    fontStyle: "italic",
  },
  xlargeItalic: {
    fontSize: 24,
    lineHeight: 32,
    fontStyle: "italic",
  },

  // ---- low opacity (faded) variants ----
  xsmallFaded: {
    fontSize: 10,
    lineHeight: 14,
    opacity: 0.6,
  },
  smallFaded: {
    fontSize: 12,
    lineHeight: 18,
    opacity: 0.6,
  },
  mediumFaded: {
    fontSize: 14,
    lineHeight: 21,
    opacity: 0.6,
  },
  defaultFaded: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.6,
  },
  largeFaded: {
    fontSize: 20,
    lineHeight: 28,
    opacity: 0.6,
  },
  xlargeFaded: {
    fontSize: 24,
    lineHeight: 32,
    opacity: 0.6,
  },

  // ---- headings, links, and misc ----
  overline: {
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "600",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
  },
  headline: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "bold",
  },
  display: {
    fontSize: 40,
    lineHeight: 44,
    fontWeight: "bold",
  },
  defaultSmall: {
    fontSize: 11,
    lineHeight: 20,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600",
    opacity: 0.6,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  link: {
    lineHeight: 30,
    fontSize: 16,
    color: "#0a7ea4",
  },
  linkPrimary: {
    lineHeight: 30,
    fontSize: 16,
    color: "#3c87f7",
  },
  code: {
    fontFamily: Platform.select({
      ios: "Menlo",
      android: "monospace",
      default: "monospace",
    }),
    fontWeight: Platform.select({ android: "bold" }) ?? "500",
    fontSize: 12,
  },
  price_font: {
    fontSize: 17,
    color: "black",
    fontWeight: "bold",
  },
  medium_price_font: {
    fontSize: 13,
    color: "black",
    fontWeight: "bold",
  },
  small_price_font: {
    fontSize: 10,
    color: "gray",
    fontWeight: "bold",
  },
  ButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
});
