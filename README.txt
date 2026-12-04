FUTURE TRIBES INTERNATIONAL LIMITED — WEBSITE PACKAGE

The website is a React application built with Vite. Its pages are separate components under src/pages.

DESIGN DIRECTION
The website uses the supplied Future Tribes identity: navy, orange and marine blue; architectural geometry;
strong typography; restrained spacing; and marine/construction imagery.

SECTIONS
Hero
Services
Company / About
Focus sectors
Process
Partner logos and horizontal partner marquee
Role-based account sign-up and log-in page
Eight tailored expertise pages, including real-estate, equipment-hire and building-materials marketplace previews
Shared listing details and quote-based enquiry checkout preview
Footer

NOTES
• The contact email and phone are placeholders and should be replaced with the company's real details.
• The account page is a front-end preview; connect an authentication service before accepting or validating accounts.
• Marketplace listings are illustrative previews, not live inventory, supplier offers or verified availability.
• Listing detail and checkout previews use a local development access bypass; the sign-up gate is a front-end demonstration, not secure access control.
• Enquiry checkout requests quotes only. It does not take payment, submit customer data or contact suppliers.
• All visual assets in /assets were extracted from the supplied brand presentation for consistency, except hero-construction.mp4, which is a self-hosted Pexels construction clip.
• The site is responsive and uses React, React Router and scoped CSS.

RUN LOCALLY
1. Install Node.js, then run `npm install` from this folder.
2. Run `npm run dev` and open the local URL printed by Vite.
3. Run `npm run build` to create the production site in `dist/`.
4. Run `npm run preview` to preview the production build locally.

PAGE STRUCTURE
• `src/pages/` contains the individual page components.
• `src/routes.js` maps the existing site paths to those components.
• `src/components/` contains the shared layout and page wrapper.
• `src/styles/` contains styles scoped to the home, account, expertise and workflow pages.
