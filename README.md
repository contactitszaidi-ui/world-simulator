# WORLD SIMULATOR

**Explore · Understand · Experiment**

A cloud-hosted, browser-based prototype for exploring the real world in an interactive 3D map.

## Prototype 0.1

- Starts focused on Bhopal, Madhya Pradesh, India.
- Includes quick views for Bhopal, Upper Lake, India, and the whole Earth.
- Uses MapLibre GL JS with OpenFreeMap vector tiles.
- Displays available building geometry as 3D extrusions at city zoom levels.
- Designed as a lightweight static site: Netlify builds and hosts it; no local Node/npm workflow is required.

## Important data limitations

This is a map prototype, not a complete digital twin. Building coverage, footprints, and height values vary by area. It does not contain building interiors, live sensor feeds, traffic feeds, or a validated simulation engine. Future scenario tools must be based on appropriate data and clearly state their assumptions.

## Cloud deployment

The repository includes `netlify.toml`. Connect this GitHub repository to the Netlify project and set the production branch to `main`. Netlify will publish the repository root on each push.

## Data and attribution

Map data © OpenStreetMap contributors. Map tiles are provided by OpenFreeMap. Their service terms and attribution requirements apply.
