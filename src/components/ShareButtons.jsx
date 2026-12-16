"use client";

import { FacebookShareButton, TwitterShareButton, LinkedinShareButton, FacebookIcon, XIcon, LinkedinIcon } from "react-share";

export default function ShareButtons({ title }) {
  const url = typeof window !== "undefined" ? window.location.href : "";
  return (
    <div className="flex items-center gap-2" aria-label="Share this lesson">
      <FacebookShareButton url={url} title={title}><FacebookIcon size={36} round /></FacebookShareButton>
      <TwitterShareButton url={url} title={title}><XIcon size={36} round /></TwitterShareButton>
      <LinkedinShareButton url={url} title={title}><LinkedinIcon size={36} round /></LinkedinShareButton>
    </div>
  );
}
