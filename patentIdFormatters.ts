import { EpoId } from "./UsptoOdpTypes";

/** Strips Text of token characters that have no value */ 
export const asUsptoApplicationId = (t: string) => t.toUpperCase().replace(/[^0-9A-Z]/g, "");

/** Formats USPTO patent ID with commas */ 
export const asUsptoPatentId = (value?: string | number) => {
  if (value === undefined) return;

  let n = `${value}`.replace(/[^0-9]/g, "");
  if (n.length === 7) {
    return `${n.substring(0, 1)},${n.substring(1, 4)},${n.substring(4, 7)}`;
  }
  if (n.length === 8) {
    return `${n.substring(0, 2)},${n.substring(2, 5)},${n.substring(5, 8)}`;
  }
  return n;
};

/** Formats text string to correct length with only publication number */ 
export const asUsptoPublicationId = (value?: string) => {
  if (!value) return;
  let n = value.replace(/[^0-9]/g, "").replace(/[^0-9]/g, "");
  if (n.length === 10) {
    return `${n.substring(0, 4)}/0${n.substring(4, 10)}`;
  }
  if (n.length === 11) {
    return `${n.substring(0, 4)}/${n.substring(4, 11)}`;
  }
};

/** Formats USPTO Application ID with tokens (eg. 11222333 => 11/222,333) */ 
export const asUsptoFormattedApplicationId = (value?: string) => {
  if (!value) return "";
  let n = value.replace(/[^0-9]/g, "");
  if (n.length === 8) {
    return `${n.substring(0, 2)}/${n.substring(2, 5)},${n.substring(5, 8)}`;
  }
  return value;
};

/** Sanitizes text to proper EpoId text format */ 
export let sanitizeCitationText = (t: string) => {
  let epoId = t.replaceAll(/[^A-Za-z0-9]+/g, "");
  let match = /(^[A-Za-z]{0,2})(\d{3,})(\w*)/.exec(epoId);
  if (match) {
    let countryCode = match[1] === "" ? "US" : match[1];
    let documentId = match[2];
    let kindCode = match[3] ?? "";
    return `${countryCode}${documentId}${kindCode}`;
  }
  return t;
};

/** Converts text to an EpoId type */ 
export let tryConvertToEpoId = (t: string):EpoId | undefined => {
  let epoId = t.replaceAll(/[^A-Za-z0-9]+/g, "");
  let match = /(^[A-Za-z]{0,2})(\d{3,})(\w*)/.exec(epoId);
  if (match) {
    let countryCode = match[1] === "" ? "US" : match[1];
    let documentId = match[2];
    let kindCode = match[3] ?? "";
    return { countryCode, documentId, kindCode };
  }
};
