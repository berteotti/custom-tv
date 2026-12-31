# Landscape assets

The launcher bundles twelve PNGs in `css/landscapes/` for offline use. The built-in image generator created these illustrative views of a valley inspired by northern Portugal. The first seven scenes date from 20 October 2026.

## Choosing a background

**Settings → Scenery → Time & weather** follows Open-Meteo's local sunrise, sunset and current conditions. Sunrise and sunset each run from 40 minutes before the event until 40 minutes after it. Without today's forecast the launcher uses 07:30 and 19:00 local time.

- Clear and partly cloudy days have separate scenes. Overcast skies or cloud cover above 72% select the overcast scene by day and cloudy night after dark. Cloud cover softens the sunrise and sunset colours.
- Fog, thunderstorms and snow each have their own scene. Rain and drizzle share dedicated day and night views. These conditions take priority over sunrise and sunset, with warmer lighting at twilight. Fog, thunderstorms and snow dim at night.
- Choose **Sunrise**, **Sunset**, **Partly cloudy**, **Fog** or **Thunderstorm** for a fixed scene. **Day** and **Night** keep the current weather. The forecast remains independent of the scenery setting. Turning off weather effects stops the animations and keeps the background image.

## Final prompts

Each prompt is the following common text plus the asset-specific text below:

Use case: photorealistic-natural. Asset type: full-screen 16:9 Samsung TV home background, landscape photograph, 1920x1080 or wider. Wide tranquil view over a real-looking northern Portuguese mountain valley, pine and oak woodland, granite slopes, a narrow winding river far below, horizon at upper middle. Natural photographic texture, believable geology, subtle atmospheric perspective. Quiet composition suitable behind white UI text; broad uncluttered sky in the upper left, more landscape detail toward bottom and right. No buildings, people, text, UI, logos, borders or watermarks. Not an illustration, not CGI, no exaggerated HDR. 

### css/landscapes/clear.png

Bright clear daytime, soft blue sky with a few delicate small clouds, natural sunlit olive-green woodland, subtle warm sunlight.

### css/landscapes/overcast.png

Rainy overcast afternoon, layered low grey clouds, visible mist drifting between dark green ridges, rain-softened distant hills, wet dark granite, lush realistic foliage. No sunbeams or blue sky.

### css/landscapes/night.png

Realistic moonlit night, muted deep blue sky with just a few faint stars, dark pine woodland and mountain silhouettes with gently visible natural texture, soft silver reflection along a distant river. No huge moon, no glowing fantasy objects, no vivid Milky Way.

### css/landscapes/snow.png

Winter snowfall, low overcast sky, snow-covered granite ridges and pine boughs, sparse delicate falling snow, natural subdued grey-white light, visible texture in fresh snow. No blue sky or sunlight.
## Additional weather scenes (20 October 2026)

Generated with the built-in image-generation tool using `css/landscapes/clear.png` as the edit target. Saved in the project as `css/landscapes/cloudy-night.png`, `css/landscapes/rainy-night.png`, and `css/landscapes/rainy-day.png`.

Each final prompt is the common prompt below followed by its specific variant:

Use case: lighting-weather. Asset type: photorealistic 16:9 landscape background for a Samsung TV launcher. Edit target: the attached clear.png landscape. Preserve the exact mountain ridges, river course, granite foreground, woodland, camera angle and framing; change only weather, lighting and atmosphere. Realistic northern Portuguese valley, natural photographic texture. Keep detail legible in shadows, restrained contrast, calm unobtrusive upper-left sky behind white interface text. No text, UI, people, buildings, logos, watermark, borders, fantasy glow or exaggerated HDR. Return a single full-bleed wide landscape image.

### css/landscapes/cloudy-night.png

Transform into a cloudy night. Dense layered charcoal-blue overcast clouds fill the sky, faint diffuse moonlight filtered through clouds, no visible moon disk, no stars, no sunlight. Deep blue-grey woodland and granite with gently readable natural texture, subdued silver-grey river reflections. No falling rain; clearly night, not daytime with a grey filter.

### css/landscapes/rainy-night.png

Transform into a rainy night. Opaque low dark storm clouds, fine natural diagonal rainfall visible against the dark hills, drifting rain mist between ridges, wet granite with subtle reflections, deep blue-grey forest, muted river under diffuse night sky light. No visible moon or stars, no sunlight, no lightning bolt, no artificial lamps, no lens droplets or bokeh. Clearly nighttime rain, preserve enough shadow detail to see the valley.

### css/landscapes/rainy-day.png

Transform into a rainy daytime afternoon. Broad low layered grey rain clouds, natural diffuse daylight without sunshine, fine visible diagonal rain across the valley, drifting rain curtains and mist softening distant ridges, wet dark granite and saturated natural green pine and oak foliage, softly rippled river. No blue sky, no sunbeams, no moon, no lightning bolt, no lens droplets. Clearly daytime and brighter than night scenes, photographic and restrained.

## Sunrise, sunset and weather scenes

The built-in image generator used `css/landscapes/clear.png` as the edit target for all five images. Each prompt starts with the following paragraph and ends with the text under the corresponding filename.

Use case: lighting-weather. Edit the attached clear.png into a single full-bleed photorealistic 16:9 wide wallpaper for a TV. Preserve the exact Portuguese valley, winding river, mountains, granite and pine trees, fixed camera and framing. Only change atmosphere, sky and illumination. Natural cinematic landscape photography, clear foreground texture and gentle shadow detail. Quiet dark lower left for legibility. No interface, lettering, logos, structures, people, frames, extreme HDR or artificial lens effects.

### css/landscapes/sunrise.png

Sunrise. Just the upper rim of a small warm sun peeking over the distant ridge near the center, soft champagne sunlight filtering through delicate ribbons of white mist floating above the reservoir, peach to pastel pink wisps in a pale robin's egg blue sky. First light gilds the right-hand pines, cool blue shadow in the woods. Fresh, luminous, peaceful.

### css/landscapes/sunset.png

Sunset. A spectacular but believable deep apricot and coral sunset reflected in the winding water. The sun has just slipped behind the distant hills. Streaks of rose-gold illuminated high clouds fan across an amethyst to indigo evening sky, muted violet ridgelines layered in the warm fading light, dark tranquil woodland. Distinct from a pale sunrise.

### css/landscapes/fog.png

Foggy day. Atmospheric sea of thick silvery low fog winding between the forested slopes in curling layers that partly conceal the river, distant ridges fading almost completely into pearl grey. Diffuse soft daylight, muted sage greens, dark wet granite, crisp pines in foreground. No sun, no falling rain.

### css/landscapes/partly.png

Partly cloudy daytime. Blue sky with scattered sculptural white cumulus clouds and shadows beneath, broken sunlight making distinct broad moving patches of light and shade on lush green wooded hills and sparkling water. Fresh air after a summer shower, excellent visibility, no precipitation.

### css/landscapes/storm.png

Thunderstorm during the day. A dark slate blue rolling shelf cloud piled high over the mountains, a single fine distant fork of lightning in the upper middle above the distant ridge, silver rain shafts in the distance, storm light glinting on the wet granite and water, forested hills in cool moody tones. Restrained, realistic drama. No close lightning, fires or destruction.
