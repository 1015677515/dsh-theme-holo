/**
 * Holo brand — host half. The work happens in the browser half (./client.js),
 * which restyles the sidebar's brand mark and wordmark; the host entry exists
 * so the bundle can be composed into the client profile like any other plugin.
 */
export const name = 'brandHolo'

export function apply() {
  // No host-side behaviour: the client half owns every visual change.
}
