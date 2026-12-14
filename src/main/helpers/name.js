/**
 * Splits a full name, as typed into the single "Name" text box, into its parts.
 *
 * The first word is the first name, the LAST word is the last name (surname),
 * and every word in between is a middle name.
 * Extra spaces (before, after or between words) are ignored.
 *
 * Examples:
 *   "John Smith"      -> { firstName: "John", middleNames: [],       lastName: "Smith" }
 *   "John Paul Smith" -> { firstName: "John", middleNames: ["Paul"], lastName: "Smith" }
 *   "Cher"            -> { firstName: "Cher", middleNames: [],       lastName: "" }
 *
 * @param fullName The name exactly as the user typed it.
 * @returns An object with firstName, middleNames (array) and lastName.
 */
export const parseFullName = (fullName = "") => {
  // Remove spaces at both ends, then split on one or more spaces/tabs (\s+)
  // so that double spaces never create empty "words".
  const words = fullName.trim().split(/\s+/).filter(Boolean);

  // Nothing (or only spaces) was typed.
  if (words.length === 0) {
    return { firstName: "", middleNames: [], lastName: "" };
  }

  // Only one word: we know the first name but not the surname.
  if (words.length === 1) {
    return { firstName: words[0], middleNames: [], lastName: "" };
  }

  // First word = first name, last word = surname, words in between = middle names.
  return {
    firstName: words[0],
    middleNames: words.slice(1, -1),
    lastName: words[words.length - 1],
  };
};
