# Ami Events website (version 2)

## What changed
- New layout based on your old site: top bar, hero, services, about, reviews, contact
- Your logo (tree) in the header, footer and browser tab
- Wedding section with sub-sections: Haldi Ceremony, Mehndi Ceremony, Sangeet Sandhya
- Separate Reception and Reunion Events sections
- Your old site's photos are built in as the covers, and your old contact details are used
- Every category and sub-category has its own gallery (up to 300 photos) managed from `admin.html`

## Update your live site (about 5 minutes)

### 1. Update the database (once)
1. Supabase > SQL Editor > New query
2. Open `supabase-update.sql`, copy everything, paste, click **Run**
   (It keeps your existing photos and reviews. It adds the sub-category feature and the new categories.)

### 2. Replace the website files
1. Unzip this folder.
2. Copy all files into your existing `ami-events` project folder in VS Code, replacing the old ones.
   **Do not replace `config.js`.** It holds your Supabase keys. This zip does not include it.
3. In the VS Code terminal:
```
git add .
git commit -m "Version 2 design"
git push
```
4. Wait 1 to 2 minutes, then refresh your site (press Ctrl+Shift+R, or hold Shift and tap reload on Mac).

### 3. Add your photos
Open `your-site/admin.html`, sign in, then:
- Use **Change cover** on any category if you want a different cover picture.
- Choose a category or sub-category in section 2 and upload photos (up to 300 each).
- Add client reviews and Google review screenshots in section 3.

## Things to edit by hand
Everything about your company is in `content.js`: phone numbers, WhatsApp number, email, address, hours, social links, category descriptions and the "5000+" and "Since 2010" figures.

## Update 2: videos, photo captions and social buttons
1. Run `supabase-update-2.sql` once in Supabase (SQL Editor > New query > paste > Run).
2. Open `admin.html`:
   - **Videos (section 4):** paste a YouTube link and a title, click **Add video**.
   - **Photo captions:** type a caption before uploading a batch, or click **Aa** on any photo to add or edit its caption.
3. Social buttons (Instagram, YouTube, Facebook) appear on the left side, under the hero, and in the footer. Change the links in `content.js`.
