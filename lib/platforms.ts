export type CheckKind = "status" | "jsonnull" | "body-absent";

export interface Platform {
  name: string;
  url: (u: string) => string;
  kind: CheckKind;
  negative?: string;
}

export const PLATFORMS: Platform[] = [
  { name: "GitHub", url: (u) => `https://github.com/${u}`, kind: "status" },
  { name: "GitLab", url: (u) => `https://gitlab.com/${u}`, kind: "status" },
  { name: "Codeberg", url: (u) => `https://codeberg.org/${u}`, kind: "status" },
  { name: "Hacker News", url: (u) => `https://hacker-news.firebaseio.com/v0/user/${u}.json`, kind: "jsonnull" },
  { name: "Keybase", url: (u) => `https://keybase.io/${u}`, kind: "status" },
  { name: "npm", url: (u) => `https://registry.npmjs.org/-/user/org.couchdb.user:${u}`, kind: "status" },
  { name: "PyPI", url: (u) => `https://pypi.org/user/${u}/`, kind: "status" },
  { name: "Docker Hub", url: (u) => `https://hub.docker.com/v2/users/${u}/`, kind: "status" },
  { name: "Chess.com", url: (u) => `https://api.chess.com/pub/player/${u}`, kind: "status" },
  { name: "Lichess", url: (u) => `https://lichess.org/api/user/${u}`, kind: "status" },
  { name: "Bluesky", url: (u) => `https://public.api.bsky.app/xrpc/com.bsky.actor.getProfile?actor=${u}.bsky.app`, kind: "status" },
  { name: "Dev.to", url: (u) => `https://dev.to/${u}`, kind: "status" },
  { name: "Medium", url: (u) => `https://medium.com/@${u}`, kind: "status" },
  { name: "SoundCloud", url: (u) => `https://soundcloud.com/${u}`, kind: "status" },
  { name: "CodePen", url: (u) => `https://codepen.io/${u}`, kind: "status" },
  { name: "Replit", url: (u) => `https://replit.com/@${u}`, kind: "status" },
  { name: "Kaggle", url: (u) => `https://www.kaggle.com/${u}`, kind: "status" },
  { name: "Behance", url: (u) => `https://www.behance.net/${u}`, kind: "status" },
  { name: "Dribbble", url: (u) => `https://dribbble.com/${u}`, kind: "status" },
  { name: "Flickr", url: (u) => `https://www.flickr.com/people/${u}`, kind: "status" },
  { name: "Letterboxd", url: (u) => `https://letterboxd.com/${u}/`, kind: "status" },
  { name: "Goodreads", url: (u) => `https://www.goodreads.com/${u}`, kind: "status" },
  { name: "Trello", url: (u) => `https://trello.com/${u}`, kind: "status" },
  { name: "Vimeo", url: (u) => `https://vimeo.com/${u}`, kind: "status" },
  { name: "Gravatar", url: (u) => `https://gravatar.com/${u}.json`, kind: "status" },
  { name: "YouTube", url: (u) => `https://www.youtube.com/@${u}`, kind: "body-absent", negative: "This page isn't available" },
  { name: "Telegram", url: (u) => `https://t.me/${u}`, kind: "body-absent", negative: "tgme_page_extra" },
  { name: "Instagram", url: (u) => `https://www.instagram.com/${u}/`, kind: "body-absent", negative: "Page Not Found" },
  { name: "TikTok", url: (u) => `https://www.tiktok.com/@${u}`, kind: "body-absent", negative: "Couldn't find this account" },
  { name: "Twitch", url: (u) => `https://www.twitch.tv/${u}`, kind: "body-absent", negative: "404" },
];