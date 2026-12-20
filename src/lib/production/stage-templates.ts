/** Seed templates — confirm actual factory stages before locking Phase 3 behavior. */
export const PRODUCTION_STAGE_TEMPLATES = [
  {
    code: "weaving",
    name: "Weaving mill",
    steps: [
      { code: "yarn_prep", name: "Yarn preparation" },
      { code: "warping_sizing", name: "Warping / sizing" },
      { code: "weaving", name: "Weaving" },
      { code: "greige_receive", name: "Greige fabric receiving" },
    ],
  },
  {
    code: "knitting",
    name: "Knitting mill",
    steps: [
      { code: "yarn_prep", name: "Yarn preparation" },
      { code: "knitting", name: "Knitting" },
      { code: "greige_receive", name: "Greige fabric receiving" },
    ],
  },
  {
    code: "dyeing_finishing",
    name: "Dyeing / finishing",
    steps: [
      { code: "greige_in", name: "Greige intake" },
      { code: "bleach_dye", name: "Bleaching / dyeing" },
      { code: "print", name: "Printing" },
      { code: "finish", name: "Finishing" },
      { code: "fg_pack", name: "Finished packing" },
    ],
  },
  {
    code: "garments",
    name: "Garments",
    steps: [
      { code: "cutting", name: "Cutting" },
      { code: "stitching", name: "Stitching" },
      { code: "finishing", name: "Finishing" },
      { code: "packing", name: "Packing" },
    ],
  },
] as const;
