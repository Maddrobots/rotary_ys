import { defineCollection, z } from "astro:content";

// Decap CMS can save cleared optional fields as "" or null.
const blankToUndefined = (value: unknown) => (value === "" || value === null ? undefined : value);
const optional = <T extends z.ZodTypeAny>(schema: T) => z.preprocess(blankToUndefined, schema.optional());
const list = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((value) => (value == null ? [] : value), z.array(schema));

const text = optional(z.string());
const url = optional(z.string().url());
const email = optional(z.string().email());

const photo = z.object({
  image: z.string(),
  alt: z.string(),
  caption: text,
});

const document = z.object({
  title: z.string(),
  file: z.string(),
  description: text,
});

const video = z.object({
  title: z.string(),
  file: text,
  url: url,
  caption: text,
});

const link = z.object({
  title: z.string(),
  url: z.string(),
  description: text,
});

const media = {
  photos: list(photo),
  documents: list(document),
  videos: list(video),
};

const programs = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    summary: z.string(),
    audience: z.string(),
    ages: z.string(),
    website: url,
    email,
    order: z.number().default(0),
    featured: z.boolean().default(true),
    ...media,
  }),
});

const clubs = defineCollection({
  type: "content",
  schema: z.object({
    name: z.string(),
    school: z.string(),
    city: z.string(),
    sponsorClub: z.string(),
    advisor: text,
    meetingInfo: text,
    email,
    website: url,
    active: z.boolean().default(true),
    ...media,
  }),
});

const leaders = defineCollection({
  type: "content",
  schema: z.object({
    name: z.string(),
    role: z.string(),
    club: text,
    email,
    phone: text,
    photo: text,
    program: text,
    order: z.number().default(0),
    youthProtection: z.boolean().default(false),
  }),
});

const events = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    dateLabel: z.string(),
    location: text,
    summary: z.string(),
    href: text,
    program: text,
    order: z.number().default(0),
  }),
});

const pages = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    headline: text,
    policyFile: text,
    policyLabel: text,
    resources: list(link),
    ...media,
  }),
});

const settings = defineCollection({
  type: "data",
  schema: z.object({
    siteName: z.string(),
    tagline: z.string(),
    footerText: z.string(),
    contactEmail: z.string().email(),
    contactPhone: text,
    districtUrl: url,
    formEndpoint: url,
    clubDirectoryNote: text,
  }),
});

export const collections = { programs, clubs, leaders, events, pages, settings };
