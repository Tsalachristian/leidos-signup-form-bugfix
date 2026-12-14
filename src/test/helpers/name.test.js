import { parseFullName } from "../../main/helpers/name";

describe("parseFullName", () => {
  // Basic case: first name + last name only
  it("returns the first and last name when only two names are entered", () => {
    expect(parseFullName("John Smith")).toEqual({
      firstName: "John",
      middleNames: [],
      lastName: "Smith",
    });
  });

  // Regression test for the bug: the middle name used to be taken as the surname
  it("uses the final word as the last name when a middle name is entered", () => {
    expect(parseFullName("John Paul Smith")).toEqual({
      firstName: "John",
      middleNames: ["Paul"],
      lastName: "Smith",
    });
  });

  // Several middle names
  it("keeps every word between the first and last name as middle names", () => {
    expect(parseFullName("John Paul George Ringo Smith")).toEqual({
      firstName: "John",
      middleNames: ["Paul", "George", "Ringo"],
      lastName: "Smith",
    });
  });

  // Extra spaces and tabs typed by mistake
  it("ignores leading, trailing and repeated whitespace", () => {
    expect(parseFullName("   John \t Paul    Smith  ")).toEqual({
      firstName: "John",
      middleNames: ["Paul"],
      lastName: "Smith",
    });
  });

  // Compound surnames stay in one piece
  it("keeps hyphenated and apostrophe surnames as a single last name", () => {
    expect(parseFullName("Mary Jane O'Brien-Smith")).toEqual({
      firstName: "Mary",
      middleNames: ["Jane"],
      lastName: "O'Brien-Smith",
    });
  });

  // Only one word: no surname can be found
  it("returns an empty last name when only one word is entered", () => {
    expect(parseFullName("Cher")).toEqual({
      firstName: "Cher",
      middleNames: [],
      lastName: "",
    });
  });

  // Empty input
  it("returns empty values when nothing or only whitespace is entered", () => {
    const empty = { firstName: "", middleNames: [], lastName: "" };

    expect(parseFullName("")).toEqual(empty);
    expect(parseFullName("    ")).toEqual(empty);
    expect(parseFullName()).toEqual(empty);
  });
});
