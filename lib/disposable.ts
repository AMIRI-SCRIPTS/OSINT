export const DISPOSABLE = new Set<string>([
  "10minutemail.com","guerrillamail.com","guerrillamail.net","mailinator.com",
  "sharklasers.com","temp-mail.org","tempmail.com","throwawaymail.com",
  "yopmail.com","getnada.com","dispostable.com","trashmail.com","maildrop.cc",
  "fakeinbox.com","mintemail.com","spamgourmet.com","mailnesia.com","mytemp.email",
  "tempail.com","emailondeck.com","moakt.com","tempr.email","discard.email",
  "emailfake.com","generator.email","burnermail.io","33mail.com","anonaddy.me",
  "simplelogin.co","relay.firefox.com","duck.com","mail.tm","inboxkitten.com",
  "temp-mail.io","cock.li","tuta.io","protonmail.com","proton.me","pm.me",
  "mailbox.org","posteo.de","gmx.com","zoho.com","yandex.com","aol.com",
]);

export function isDisposable(domain: string): boolean {
  return DISPOSABLE.has(domain.toLowerCase());
}