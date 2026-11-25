import type { MDXComponents } from "mdx/types";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";

// Global element overrides for every MDX file. Required by @next/mdx in the App Router.
const components: MDXComponents = {
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    ),
  img: ({ alt = "", ...props }) => (
    <Image
      alt={alt}
      sizes="(max-width: 768px) 100vw, 768px"
      style={{ width: "100%", height: "auto" }}
      {...(props as Omit<ImageProps, "alt">)}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
