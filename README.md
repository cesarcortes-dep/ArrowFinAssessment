### State Strategy

I used local React state inside a custom hook useMockPriceFeed with a
setInterval loop. This keeps the 100-250ms updates scoped to the Price Ladder
only, avoids global re-renders, and stays simple for an assessment. Because the
data is highly volatile and only needed by this widget, a global store (Context,
Zustand) would add complexity without a clear benefit. Local state plus memoized
rows keeps updates fast and predictable.

### Scaling the UI

If this ladder needed to appear in 10 workspaces simultaneously:

- Use a shared feed source (one WebSocket) and fan out to each instance.
- Keep each ladder virtualized if levels grow (only render visible rows).
- Memoize rows and use stable references so only changed levels re-render.
- Throttle UI updates (batch updates to 60fps) to avoid UI overload.

### Error Handling

For real-time feeds, I would add a timestamp check: if the last update is older than a threshold, show a
visible data laggin banner and pause actions as buttons.
Sequence numbers: detect missed updates and request a resync snapshot.
A fallback snapshot fetch if the stream is out of sync.

### Mentorship

Two practices I would enforce for a junior developer:
Clear data contracts: explicit TypeScript types and defensive handling of
missing or malformed data.
