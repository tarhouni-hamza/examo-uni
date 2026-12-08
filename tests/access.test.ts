import { describe, it, expect } from "vitest";
import { ownsResource, assertOwner } from "../server/access";
describe("resource ownership", () => {
  it("allows the owner", () =>
    expect(ownsResource("user-a", "user-a")).toBe(true));
  it("denies another user", () =>
    expect(ownsResource("user-a", "user-b")).toBe(false));
  it("throws on cross-user access", () =>
    expect(() => assertOwner("user-a", "user-b")).toThrow(
      "Resource not found",
    ));
});
