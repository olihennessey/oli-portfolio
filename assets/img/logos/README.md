# Logos

Every organisation on the site currently shows a **monogram badge**: a short code in
a rounded tile, styled with the site's accent. No image files are involved, so there
is nothing to break and no 404s.

Real logos are a drop-in replacement. I did not add them myself because they are
other people's trademarks: the RAF Air Cadets crest, the Microsoft logo, the PADI
logo and so on are not mine to copy into this repo, and an approximation drawn from
memory would be wrong in a way people notice.

## Adding a real logo

1. Get the file from the organisation's own press or brand page, which is where the
   usage terms live too. SVG is best, PNG at 2x is fine.
2. Save it here, lower case, hyphenated: `raf-air-cadets.svg`, `microsoft.svg`.
3. In the page, swap the monogram span for an image:

```html
<!-- before -->
<span class="logo-mark" aria-hidden="true">RAF<br>AC</span>

<!-- after -->
<img class="logo-mark" src="assets/img/logos/raf-air-cadets.svg" alt="" width="44" height="44">
```

Keep `alt=""`. The organisation is already named in the heading right next to it, so
alt text would just repeat it to a screen reader.

If a logo is dark and disappears against the background, add the tile modifier for a
white backing:

```html
<img class="logo-mark logo-mark--tile" src="..." alt="" width="44" height="44">
```

## Monograms in use

| Monogram | Organisation |
| --- | --- |
| RAF AC | Royal Air Force Air Cadets |
| FLT CDR, SGT, CPL, CDT | cadet appointments and ranks, not organisations |
| MS | Microsoft |
| OU | The Open University |
| DofE | The Duke of Edinburgh's Award |
| DBS | UK Home Office |
| ASDAN | ASDAN |
| SJA | St John Ambulance |
| PADI | PADI |
| CVC | Cadet Vocational College |
| NC | Nottingham College |
| RC | RockCorps |
| CI | Camps International |
| SCT, CUB, BVR | The Scouts sections |
| AIK | Aikido Shobukan Nottingham |
