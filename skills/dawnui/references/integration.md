# Integration

- Identify what changes after the gesture. Use one expressive transition for the main action, quieter feedback elsewhere. Prefer an explicit keyboard control for long presses, drags and gestures.
- For a prototype, serve the exported HTML from a separate static path. Give the iframe a descriptive title, responsive dimensions and only the sandbox permissions it needs. A sandboxed frame may limit clipboard, downloads and storage. Check those features if used.
- For React, Next or Vue, use a static asset and an isolated frame first. For native integration, inspect the component implementation, move DOM listeners into lifecycle hooks, and dispose observers and animation loops. Avoid loading the entire gallery or injecting script strings into the host document. Files are standalone demos, not framework-native packages.
- Bind business state explicitly. Approval, deletion, chat, billing and similar examples simulate outcomes. Keep destructive operations disconnected until the user supplies the intended integration and permissions. Support reduced motion and test focus restoration.
- Complete sites and apps can reference adjacent assets. The standalone guarantee is for component exports only. Keep the full license notice with redistributed code.
