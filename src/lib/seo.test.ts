import { describe, expect, it } from "vitest";
import { bayekJsonLd, serializeJsonLd } from "./seo";

type Node = Record<string, unknown>;

describe("Bayek structured data", () => {
  it("has the parent and both arms with their public names and emails", () => {
    const graph = bayekJsonLd()["@graph"] as Node[];
    expect(graph.map((n) => [n["@type"], n.name, n.email])).toEqual([
      ["Organization", "Bayek", "hi@bayek.org"],
      ["LocalBusiness", "Bayek Integrated Services Ltd", "services@bayek.org"],
      ["GeneralContractor", "Bayek Construction", "construction@bayek.org"],
    ]);
    for (const node of graph) {
      expect(node.areaServed).toEqual({ "@type": "Country", name: "Nigeria" });
    }
  });

  it("carries no address, phone, hours, socials or share image", () => {
    const text = serializeJsonLd(bayekJsonLd());
    for (const key of ["address", "PostalAddress", "geo", "openingHours", "telephone", "sameAs", "image"]) {
      expect(text).not.toContain(key);
    }
    expect(text).not.toContain("<");
    expect(JSON.parse(text)).toEqual(bayekJsonLd());
  });
});
