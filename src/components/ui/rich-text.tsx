import { Box, BoxProps } from "@chakra-ui/react";
import parse, { attributesToProps, domToReact, DOMNode, Element, HTMLReactParserOptions } from "html-react-parser";
import NextLink from "next/link";

export interface RichTextProps extends BoxProps {
  /** HTML from the Pages CMS rich-text editor. Content comes from this repository, not from visitors. */
  html: string;
}

/**
 * Links to pages on this site ("/contact", "/faq#question"), which can use client-side navigation.
 * External links, protocol-relative URLs, mailto/tel, same-page "#" links and links to files
 * (e.g. "/images/flyer.pdf") are left as regular anchors.
 */
function isInternalPageLink(el: Element): boolean {
  const href = el.attribs.href;
  if (!href || !href.startsWith("/") || href.startsWith("//")) return false;
  if (el.attribs.target === "_blank" || "download" in el.attribs) return false;
  const path = href.split(/[?#]/)[0];
  return !/\.[a-z0-9]+$/i.test(path);
}

const options: HTMLReactParserOptions = {
  replace(node) {
    if (node instanceof Element && node.name === "a" && isInternalPageLink(node)) {
      const { href, ...props } = attributesToProps(node.attribs) as { href: string } & Record<string, unknown>;
      return (
        <NextLink href={href} {...props}>
          {domToReact(node.children as DOMNode[], options)}
        </NextLink>
      );
    }
  },
};

export default function RichText({ html, ...props }: RichTextProps) {
  return (
    <Box
      fontSize={{ base: "md", mdDown: "sm" }}
      css={{
        "& p": { marginBottom: "0.75em" },
        "& > :last-child": { marginBottom: 0 },
        "& a": { textDecoration: "underline", textUnderlineOffset: "3px" },
        "& ul, & ol": { paddingLeft: "1.5em", marginBottom: "0.75em" },
        "& ul": { listStyleType: "disc" },
        "& ol": { listStyleType: "decimal" },
        "& li": { marginBottom: "0.25em" },
        "& h1, & h2, & h3, & h4": { fontWeight: "bold", marginBottom: "0.5em" },
        "& img": { maxWidth: "100%", height: "auto" },
      }}
      {...props}
    >
      {parse(html, options)}
    </Box>
  );
}
