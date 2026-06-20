# Canvas Box Select Design

## Goal

Add box selection inside the canvas so users can hold the left mouse button on empty canvas space, drag a selection rectangle, and select every canvas node that intersects the rectangle.

## Scope

This first version supports multi-selection and batch deletion. It does not support moving a selected group together. Single-node dragging, middle-button canvas panning, wheel zooming, drag-and-drop image import, and existing save/restore behavior must continue to work.

## Current Context

The app is a single-file infinite canvas in `index.html`. Canvas items are `.item` elements inside `#world`. A single selected item is currently tracked by `state.selectedElement`, styled with `selected` and `is-selected`, and deleted by `deleteSelected()`. Left pointer down on an item starts item dragging. Left pointer down on empty `#viewport` clears selection. Middle pointer drag pans the canvas.

## Interaction Design

When the user presses the left mouse button on empty canvas space, the app records the pointer start position. If the pointer moves past a small threshold, the app enters box-select mode and shows a translucent selection rectangle above the canvas.

During dragging, the rectangle follows the pointer. The app converts the rectangle from screen coordinates to canvas coordinates, checks each `.item` bounds, and applies selected styling to every item whose bounds intersect the rectangle.

When the user releases the pointer, the rectangle disappears and the current multi-selection remains visible. If the pointer never crosses the drag threshold, the action remains a normal empty-canvas click and clears selection.

Pressing `Delete` deletes every selected item. The floating delete button also deletes every selected item. If exactly one item is selected, the delete bubble remains anchored to that item. If multiple items are selected, the delete bubble anchors near the combined selection bounds.

## State Design

Add multi-select state while keeping the existing single-select behavior compatible:

- `selectedElements`: a `Set` of selected `.item` elements.
- `isBoxSelecting`: true while drawing the selection rectangle.
- `boxSelectStart`: screen-space pointer start `{ x, y }`.
- `boxSelectCurrent`: screen-space pointer current `{ x, y }`.
- `boxSelectPointerId`: pointer id captured by the viewport.

`state.selectedElement` remains as a compatibility alias for the primary selected element. When one or more items are selected, it points to the first selected item; when none are selected, it is `null`.

## Functional Units

Selection helpers:

- `setSelected(element)` becomes a wrapper around the multi-select helpers.
- `setSelectedElements(elements)` clears old selection classes, stores the new set, applies `selected` and `is-selected`, updates status text, and updates the floating delete button.
- `clearSelection()` selects an empty array.

Box-select helpers:

- `startBoxSelect(event)` records the pointer start.
- `updateBoxSelect(event)` starts visual selection after the movement threshold and updates the rectangle.
- `finishBoxSelect()` hides the rectangle and leaves the selected items active.
- `cancelBoxSelect()` hides the rectangle without changing the current selection.
- `getSelectionBoxCanvasBounds()` converts the screen rectangle into canvas coordinates.
- `getItemCanvasBounds(element)` reads item `left`, `top`, `offsetWidth`, and `offsetHeight`.
- `boundsIntersect(a, b)` returns true when item bounds intersect the selection box.

Deletion:

- `deleteSelected()` removes every selected element. It pushes history once before removal, clears selection, updates empty state, and shows a batch-aware toast.

## Edge Cases

Tiny pointer movement should not trigger box selection. The threshold is 4 CSS pixels.

The box selection starts only when `event.button === 0` and `event.target === viewport`. It must not start from toolbar controls, dialogs, project screens, files being dragged over the viewport, or existing `.item` elements.

Box selection must respect zoom and pan by using the same screen-to-canvas math as existing item placement.

If no items intersect the box, releasing the pointer clears selection.

Escape cancels an active box selection and hides the rectangle.

## Testing

Add structural tests that assert:

- The page includes a selection rectangle element or class.
- The script defines box-select state such as `isBoxSelecting`, `boxSelectStart`, and `selectedElements`.
- The script includes helper names for box-select lifecycle and bounds intersection.
- `deleteSelected()` handles multiple selected elements.
- Existing assertions for item selection, delete bubble, context menu, pointer dragging, and keyboard delete remain valid.

Manual verification should cover:

1. Click empty canvas clears selection.
2. Drag from empty canvas shows a selection rectangle.
3. Releasing over multiple images selects all intersecting images.
4. Delete removes all selected images and one undo restores them.
5. Middle-button panning still works.
6. Dragging a single item still works.
