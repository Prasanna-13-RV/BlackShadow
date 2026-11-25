# Black Shadows Fotography Company

A static website for Black Shadows Fotography Company's wedding photography
and cinematic film portfolio. It includes a home page, studio information, a
gallery and phone contact links.

## Run locally

No build step or package installation is required. From the project directory,
run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://localhost:8000/`. Refresh the browser after changes; stop the
server with Ctrl+C.

## Deploy on Cloudflare Pages

1. Commit and push the website files, including `images/blackshadow_logo.jpeg`.
2. In **Workers & Pages**, create a Pages project and connect the repository.
3. Use your production branch, `exit 0` as the build command, and `.` as the
   build output directory. Deploy and check the resulting `pages.dev` site.
4. Add a custom domain in the project settings when ready.

## Deploy on Vercel

1. Commit the website files, including `images/blackshadow_logo.jpeg`, and
   import the repository into Vercel.
2. Select the **Other** framework preset. Leave the build command and output
   directory unset; the repository root contains the static site.
3. Deploy, then check the home, about and gallery pages, navigation and contact
   links on the deployment URL.

There are no environment variables or server-side services required. The
contact button opens the visitor's phone application; it does not submit a
form. The directions link opens a map search. The site uses externally hosted
Cloudinary photographs, Google Fonts and some decorative images, so those
services must remain accessible.

## Before launch

- Confirm the contact details and map search result on the deployed site.
- After choosing the production domain, add absolute canonical URLs and
  `og:url` and `og:image` tags to each page for consistent search and social
  sharing previews. Use a publicly accessible image URL and verify the preview
  on the deployed site.
- Confirm that the external photographs and decorative assets load on the
  deployed domain.

## Files

- `index.html`, `about.html`, `gallery.html`: site pages and page metadata.
- `style/`: page layouts, navigation and animations.
- `js/`: site scripts, including the responsive navigation.
- `images/blackshadow_logo.jpeg`: header logo and favicon.

The navigation is usable with a keyboard and remains available without
JavaScript. Animations respect the visitor's reduced-motion preference.
