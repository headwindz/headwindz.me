---
name: add-resource
description: Add a supplied resource to the headwindz.me AI resource library with one category and relevant topic tags. Update the AI roadmap when the resource exposes a gap in its concepts or relationships.
---

# Add resource

Use the supplied URL or identify the original source from the title or details provided. Verify the title, author or publisher, canonical URL, and subject from the source. If the page is inaccessible, use reliable metadata or the supplied details and flag anything you could not verify. Ask for a link or more detail if you cannot identify the resource confidently.

1. Read `data/aiResources.ts`, `data/aiCategories.ts`, and `data/aiRoadmap.ts`. Search the library for the canonical URL, common URL variants, and the title and provider. Reuse the existing entry for the same resource and correct its metadata or classification when warranted.
2. Add the entry to `aiResources` using the existing fields and English labels. Choose exactly one category. Group courses and comprehensive tutorials under Courses (`general`). For other resources, choose the category that best matches the main subject. If none fits, add a reusable category with a kebab-case key and an English label to `aiCategories`. Apply distinct topic tags for concepts the resource covers substantively. Reuse existing keys where they fit.
3. Add an `aiTopics` entry for every new category key. The current `AiTopic` type derives from `AiCategory` and excludes `general`. Roadmap topic drawers pick up resources automatically by tag. Add a visible node in `aiAgentNodes` only for a distinct AI-agent concept that belongs on the map. Position it near related nodes without overlap and connect it through `aiTopics` using descriptions that explain the relationships. Edit existing relationships when needed and preserve the concept graph.
4. Follow the repository's validation instructions in `AGENTS.md`. Verify the resource appears under the chosen category, its tag filters, and the matching topic drawers. If the graph changed, check that new nodes are readable and their intended edges render. Report the resource, category, tags, and any roadmap changes.
