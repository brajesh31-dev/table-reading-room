# Native table configuration

The fixed source contains eight immutable synthetic records. Each has an identifier, fixed specimen name, family, nullable index, edition and nullable tone. The optional column priority is a permutation of the four optional identifiers; visibility is a unique subset whose canonical representation follows source column order. The active sort is either one visible column including the permanent name, or null for source order. Direction is asc or desc, normalized to asc when no sort is applied. The model rejects malformed arrays, invalid identifiers and direction values. Hiding the current sort normalizes the sort to null.

## Stable ordering

The model maps each supplied row to a pair of the row and its original array index. The comparator places null after any non-null value regardless of direction. For two non-null values it compares their native string or numeric lexical/numeric ordering and reverses only that nonzero result for desc. Equal non-null values and multiple null values compare by original source index; ties therefore never acquire prior UI-sort order or reverse in descending order. Zero is not missing. The source array is not mutated.

The independent verification oracle repeatedly selects the smallest or largest remaining value, extracts all equal entries in their original order, and finally appends nulls in original order. It does not reuse the implementation's pairwise comparator.

## Columns and history

The table result always begins with name, then optional columns in priority order restricted to visible entries. The actual HTML header and body cells are rebuilt to match that projection; they are not visually reordered with CSS. The native header nodes survive changes that only sort rows, so the focused button remains in place. Changing visible column structure is initiated through separate controls. Priority may be changed for a hidden field, and when shown it resumes its assigned position. History stores at most 32 immutable configurations; exact no-op edits do not enter it. Undo restores sort, direction, visibility and priority together; Reset restores the original state.
