# Prompt record

> This file records the brief and the two revisions represented in the submitted page. The follow-up prompts below are implementation briefs reconstructed from the request and this revision; they are not quoted verbatim from the user. No earlier screenshot was included with the starter project.

## Initial prompt

I would like a page introducing a campus café called "Campus Corner". It is mainly for students who want a quiet place to read, chat and take a break between classes.

The page should include the café name and a short welcome message, an introduction to the space, three recommended drinks with prices, a few photos, opening hours, the location and contact information.

Use a chalkboard-café style rather than a typical cream-and-brown look: deep green, chalk white and a warm yellow accent. Make the café name and main image stand out, keep the text easy to read, and leave enough space between sections. The page should look comfortable on both a computer and a phone.

Only one static display page is needed, with no ordering, payment, registration or login. Use clearly identified sample information where details have not been provided.

**First version:** The provided project contains this first version, but no screenshot of it was included. It already had the requested sections, sample prices and contact details, three illustrated drinks, a gallery, and responsive layouts. The main opportunity for revision was to give the page a clearer visual hierarchy and make the calls to action and repeated information easier to scan.

## Follow-up prompt 1

**Prompt:** Refine the existing Campus Corner page into a more polished second version while keeping it a single responsive static café page. Preserve the chalkboard green, chalk white and warm yellow identity, but make the hero more distinctive, improve the navigation and calls to action, and give the space, menu, gallery and visit sections a more consistent editorial layout. Keep all sample details clearly labelled and keep the page usable on small screens.

**What changed:** The hero now has a clearer eyebrow, stronger type hierarchy, two direct links and a framed illustration. Navigation has clearer section labels and a prominent visit link. The café highlights use a numbered list, drink cards share consistent structure and contrast, and the gallery and visit area use more deliberate captions, labels and spacing.

## Follow-up prompt 2

**Prompt:** Review the revised page for practical accessibility and responsive details. Keep semantic landmarks and keyboard focus visible, preserve reduced-motion preferences, avoid hiding content on narrow screens, and keep the sample data and one-page scope intact.

**What changed:** The page retains labelled navigation, semantic sections, headings, table row headers, descriptive image alternatives, visible focus treatment, and reduced-motion handling. On small screens the navigation can scroll horizontally, the hero and cards stack, and section spacing adjusts. The visit section continues to label all café contact and location details as samples.

## Problems encountered and how they were solved

- A stray `package-lock.json` was committed to the root of the repository by running `npm install` in the wrong folder. I removed it with `git rm` and pushed again.
- The provided folder did not contain a separate Assignment 2 brief or a screenshot of the first version. I used the supplied Assignment 1 café brief as the design constraints for this revision and recorded that the earlier screenshot was unavailable rather than implying that one had been captured.
