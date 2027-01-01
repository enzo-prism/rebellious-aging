# Updating Suz’s website

The homepage and the group page use the newest published essay from the blog calendar. Keep each post’s original date and publishing gate. The film on the homepage is an editorial pick in `src/data/suzVideos.ts`. The library, group conversation cards, watch pages, site search, sitemap and crawler guide share one approved video list.

## Add a published video

1. Take a fresh YouTube posts export from Suz’s publishing workflow. Use the normalized JSON array (or an object containing `posts`) with native YouTube IDs, creation dates, publication and privacy status. Keep that export outside Git.
2. In a separate folder, save a still from the published cut as `still.webp` and reviewed timed captions as `captions.vtt`. Use plain WebVTT, one timing line and text per cue, without cue numbers or overlaps. Check names, timing and words against the cut.
3. Copy one entry from `src/data/approvedVideos.json` into `video.json` there. Replace the title, topic, slug, YouTube ID, description, question and related public story slug. Use `wide` for landscape video. Set `approved` to true only after the clip is approved for the site. The importer reads the publication date from the channel export.
4. Run `npm run video:import -- /path/to/youtube-all.json /path/to/entry --check`. Run again without `--check` to add the entry locally. Never import a queue, private group material, or a family video without approval.
5. Run `npm run readiness:verify` and inspect the transcript, player, framing and links before publishing. The first three entries by release date appear under Latest from Suz. The newest video also supplies a discussion prompt. Nothing in the importer posts to social media or schedules a release.

## Measurement

GA4 receives facebook_group_click, substack_profile_click and suz_video_click with the section parameter. suz_video_play records the first actual playback per player, keyed by video_id. A click on the homepage can be compared to playback on the next page using a GA4 path or funnel. Count approvals in Facebook and subscriptions in Substack. Clicks and plays do not count as completed leads.

## Recipe art

For a verified photo, replace the image and alt text on the relevant recipe, remove the illustrated flag and check the list, recipe, print and sharing views. Keep recipe credits intact.
