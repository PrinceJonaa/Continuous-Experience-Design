# Working on Continuous Experience Design

Start with the intended outcome, its evidence and what should survive a correction.
Reuse existing IDs from flows/graphs.json where the semantics match. Extend recipes/workflows.json for new combinations. Model new information dependencies separately.
Keep the engine independent of rendering, network calls and platform APIs. Keep trusted authorization and irreversible actions in the consuming application.
Never add private customer data, credentials or internal workspace links to fixtures.
Regenerate index.html and docs/graphs.md with npm run build after source changes. Run npm run check locally. Avoid remote dispatch, reruns and polling unless explicitly requested.

For design and flow changes, read DESIGN.md. Before editing, identify the problem, source, dependencies, alternative and expected result. Record the rationale and tradeoff in the change description. Test the normal path, interruption and correction. Distinguish automated checks from observed user outcomes. Keep example styling local.
