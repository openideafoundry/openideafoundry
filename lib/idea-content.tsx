import { Fragment } from "react";
// Deliberately small Markdown subset: text paragraphs and HTTPS links. No HTML.
export function IdeaContent({ text }: { text: string }) {
  return text.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{
    paragraph.split(/(\[[^\]]+\]\(https:\/\/[^\s)]+\))/g).map((part, partIndex) => {
      const link = /^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/.exec(part);
      return link ? <a key={partIndex} href={link[2]}>{link[1]}</a> : <Fragment key={partIndex}>{part}</Fragment>;
    })
  }</p>);
}
