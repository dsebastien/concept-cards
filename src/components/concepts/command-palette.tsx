import {
    useState,
    useEffect,
    useEffectEvent,
    useLayoutEffect,
    useRef,
    useMemo,
    useCallback,
    memo
} from 'react'
import { defaultRangeExtractor, useVirtualizer, type Range } from '@tanstack/react-virtual'
import {
    FaSearch,
    FaTh,
    FaList,
    FaFilter,
    FaTimes,
    FaInfoCircle,
    FaCheckCircle
} from 'react-icons/fa'
import { cn } from '@/lib/utils'
import {
    buildPaletteResults,
    type PaletteItem,
    type PaletteRow,
    withPinnedIndex
} from '@/lib/command-palette-search'
import ConceptIcon from '@/components/concepts/concept-icon'
import type { CommandPaletteProps } from '@/types/command-palette-props.intf'

// Estimated row heights, for a root font size of 16px. The virtual list measures
// each row that it renders: the estimates only place the rows not rendered yet.
const ROOT_FONT_SIZE = 16
const ITEM_ROW_HEIGHT = 64 // min-h-16
const FIRST_HEADER_ROW_HEIGHT = 28 // py-1.5 (12px) + text-xs line (16px)
const HEADER_ROW_GAP = 8 // gap between groups (mt-2 on each header but the first)
const LIST_PADDING_START = 8
const LIST_PADDING_END = 16
const OVERSCAN = 4

const getRowHeight = (row: PaletteRow | undefined): number => {
    if (!row || row.kind === 'item') return ITEM_ROW_HEIGHT
    return row.isFirst ? FIRST_HEADER_ROW_HEIGHT : FIRST_HEADER_ROW_HEIGHT + HEADER_ROW_GAP
}

// The rows are sized in rem: the estimates follow the root font size
const getRootFontScale = (): number => {
    const size = parseFloat(getComputedStyle(document.documentElement).fontSize)
    return size > 0 ? size / ROOT_FONT_SIZE : 1
}

// The virtual list caches the measured size of a row by its key. The first header
// has another height, so it gets its own key: a size cached for one key must never
// apply to a row of another height
const getRowKey = (row: PaletteRow | undefined, index: number): string => {
    if (!row) return String(index)
    if (row.kind === 'item') return row.item.id
    return row.isFirst ? `${row.id}-first` : row.id
}

const LISTBOX_ID = 'command-palette-results'
const getOptionId = (itemIndex: number) => `command-palette-option-${itemIndex}`

/**
 * The palette does no work while it is closed: the dialog mounts when it opens,
 * so the query and the selection start fresh on each opening.
 */
const CommandPalette: React.FC<CommandPaletteProps> = (props) => {
    if (!props.isOpen) return null
    return <CommandPaletteDialog {...props} />
}

const CommandPaletteDialog: React.FC<CommandPaletteProps> = ({
    onClose,
    concepts,
    onShowDetails,
    onSetViewMode,
    onSetCategory,
    categories,
    isExplored
}) => {
    const [query, setQuery] = useState('')
    const [selectedIndexState, setSelectedIndex] = useState(0)
    const inputRef = useRef<HTMLInputElement>(null)
    const scrollRef = useRef<HTMLDivElement>(null)
    const lastPointerRef = useRef<{ x: number; y: number } | null>(null)

    const results = useMemo(
        () => buildPaletteResults(query, concepts, categories),
        [query, concepts, categories]
    )
    const { rows, items, rowIndexByItemIndex } = results
    // Keep the selection inside the items, also when the props change while the palette is open
    const selectedIndex = Math.min(selectedIndexState, Math.max(items.length - 1, 0))

    // A new key function for each row list makes the virtualizer place the rows again.
    // A row keeps its measured size from one query to the next: the size cache is by key.
    const getItemKey = useCallback((index: number) => getRowKey(rows[index], index), [rows])
    const [rootFontScale] = useState(getRootFontScale)
    const estimateSize = useCallback(
        (index: number) => getRowHeight(rows[index]) * rootFontScale,
        [rows, rootFontScale]
    )

    // The row of the selected item stays rendered when it scrolls out of view:
    // aria-activedescendant on the input must always name an element of the DOM
    const selectedRowIndex = rowIndexByItemIndex[selectedIndex]
    const rangeExtractor = useCallback(
        (range: Range) => withPinnedIndex(defaultRangeExtractor(range), selectedRowIndex),
        [selectedRowIndex]
    )

    const virtualizer = useVirtualizer({
        count: rows.length,
        getScrollElement: () => scrollRef.current,
        estimateSize,
        getItemKey,
        rangeExtractor,
        overscan: OVERSCAN,
        paddingStart: LIST_PADDING_START,
        paddingEnd: LIST_PADDING_END,
        // Scrolling to the first or the last row also shows the list padding
        scrollPaddingStart: LIST_PADDING_START,
        scrollPaddingEnd: LIST_PADDING_END
    })

    // Rows removed in a commit are still connected when their ref detaches, so the
    // virtualizer keeps observing them. After a query change, the resize event of
    // such a row would take the place of the live row that now has its index. A
    // call with no element makes the virtualizer forget the removed rows first.
    useLayoutEffect(() => {
        virtualizer.measureElement(null)
    })

    useEffect(() => {
        inputRef.current?.focus()
    }, [])

    const activate = useCallback(
        (item: PaletteItem) => {
            switch (item.type) {
                case 'concept':
                    onShowDetails(item.concept)
                    break
                case 'action':
                    onSetViewMode(item.viewMode)
                    break
                case 'category':
                    onSetCategory(item.category)
                    break
            }
            onClose()
        },
        [onShowDetails, onSetViewMode, onSetCategory, onClose]
    )

    // Select on pointer movement only: rows that scroll under a still pointer
    // must not take the selection from the keyboard
    const handlePointerMove = useCallback((itemIndex: number, x: number, y: number) => {
        const last = lastPointerRef.current
        if (last && last.x === x && last.y === y) return
        lastPointerRef.current = { x, y }
        setSelectedIndex(itemIndex)
    }, [])

    const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value)
        setSelectedIndex(0)
        if (scrollRef.current) scrollRef.current.scrollTop = 0
    }

    const moveSelection = (next: number, goingUp: boolean) => {
        setSelectedIndex(next)
        const rowIndex = rowIndexByItemIndex[next]
        if (rowIndex === undefined) return
        // Going up to the first item of a group also shows the group header
        const target = goingUp && rows[rowIndex - 1]?.kind === 'header' ? rowIndex - 1 : rowIndex
        virtualizer.scrollToIndex(target, { align: 'auto' })
    }

    // Keyboard navigation. An Effect Event reads the current items and selection,
    // so the document listener below subscribes only once.
    const handleKeyDown = useEffectEvent((e: KeyboardEvent) => {
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault()
                if (selectedIndex < items.length - 1) moveSelection(selectedIndex + 1, false)
                break
            case 'ArrowUp':
                e.preventDefault()
                if (selectedIndex > 0) moveSelection(selectedIndex - 1, true)
                break
            case 'Enter': {
                // Enter while a text composition (IME) is open confirms the composition
                if (e.isComposing) break
                // Enter on another control (the close button) belongs to that control.
                // Everywhere else, also with the focus on the results, it runs the selection
                if (
                    e.target !== inputRef.current &&
                    e.target instanceof Element &&
                    e.target.closest('button, a[href], input, textarea, select')
                )
                    break
                e.preventDefault()
                const item = items[selectedIndex]
                if (item) activate(item)
                break
            }
            case 'Escape':
                e.preventDefault()
                onClose()
                break
        }
    })

    useEffect(() => {
        const listener = (e: KeyboardEvent) => handleKeyDown(e)
        document.addEventListener('keydown', listener)
        return () => document.removeEventListener('keydown', listener)
    }, [])

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose()
        }
    }

    return (
        <div
            className='fixed inset-0 z-[100] flex items-start justify-center bg-black/70 pt-[15vh] backdrop-blur-sm'
            onClick={handleBackdropClick}
            role='dialog'
            aria-modal='true'
            aria-label='Command palette'
        >
            <div className='bg-background border-primary/10 w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl'>
                {/* Search Input */}
                <div className='border-primary/10 flex items-center gap-3 border-b px-4 py-3'>
                    <FaSearch className='text-primary/40 h-5 w-5' />
                    <input
                        ref={inputRef}
                        type='text'
                        value={query}
                        onChange={handleQueryChange}
                        placeholder="Type to search concepts, actions, or press 'Esc' to close..."
                        className='placeholder:text-primary/40 flex-1 bg-transparent text-lg outline-none'
                        role='combobox'
                        aria-label='Search concepts and commands'
                        aria-autocomplete='list'
                        aria-expanded={rows.length > 0}
                        aria-controls={rows.length > 0 ? LISTBOX_ID : undefined}
                        aria-activedescendant={
                            items.length > 0 ? getOptionId(selectedIndex) : undefined
                        }
                    />
                    <button
                        onClick={onClose}
                        className='text-primary/40 hover:text-primary cursor-pointer rounded p-1 transition-colors'
                        aria-label='Close command palette'
                    >
                        <FaTimes className='h-4 w-4' />
                    </button>
                </div>

                {!query.trim() && (
                    <div className='text-primary/40 px-5 pt-3 text-sm'>
                        Type to search concepts.
                    </div>
                )}

                {/* Result count for screen readers */}
                <div className='sr-only' aria-live='polite'>
                    {query.trim()
                        ? `${items.length} ${items.length === 1 ? 'result' : 'results'}`
                        : ''}
                </div>

                {/* Results */}
                <div ref={scrollRef} className='max-h-[60vh] overflow-auto px-2'>
                    {rows.length === 0 ? (
                        <div className='text-primary/40 py-8 text-center'>
                            No results found for "{query}"
                        </div>
                    ) : (
                        <div
                            id={LISTBOX_ID}
                            role='listbox'
                            aria-label='Results'
                            className='relative w-full'
                            style={{ height: `${virtualizer.getTotalSize()}px` }}
                        >
                            {virtualizer.getVirtualItems().map((virtualRow) => {
                                const row = rows[virtualRow.index]
                                if (!row) return null
                                return (
                                    <div
                                        key={virtualRow.key}
                                        ref={virtualizer.measureElement}
                                        data-index={virtualRow.index}
                                        role='presentation'
                                        className='absolute top-0 left-0 w-full'
                                        style={{ transform: `translateY(${virtualRow.start}px)` }}
                                    >
                                        {row.kind === 'header' ? (
                                            <div
                                                aria-hidden='true'
                                                className={cn(
                                                    'text-primary/40 px-3 py-1.5 text-xs font-medium tracking-wider uppercase',
                                                    !row.isFirst && 'mt-2'
                                                )}
                                            >
                                                {row.label}
                                            </div>
                                        ) : (
                                            <CommandItem
                                                item={row.item}
                                                itemIndex={row.itemIndex}
                                                setSize={items.length}
                                                isSelected={selectedIndex === row.itemIndex}
                                                isExplored={
                                                    row.item.type === 'concept' &&
                                                    isExplored(row.item.concept.id)
                                                }
                                                onPointerMove={handlePointerMove}
                                                onActivate={activate}
                                            />
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className='border-primary/10 text-primary/40 flex items-center gap-4 border-t px-4 py-2 text-xs'>
                    <span className='flex items-center gap-1'>
                        <kbd className='border-primary/20 bg-primary/5 rounded border px-1.5 py-0.5'>
                            ↑↓
                        </kbd>
                        Navigate
                    </span>
                    <span className='flex items-center gap-1'>
                        <kbd className='border-primary/20 bg-primary/5 rounded border px-1.5 py-0.5'>
                            Enter
                        </kbd>
                        Select
                    </span>
                    <span className='flex items-center gap-1'>
                        <kbd className='border-primary/20 bg-primary/5 rounded border px-1.5 py-0.5'>
                            Esc
                        </kbd>
                        Close
                    </span>
                </div>
            </div>
        </div>
    )
}

const ItemIcon: React.FC<{ item: PaletteItem }> = ({ item }) => {
    switch (item.type) {
        case 'concept':
            return (
                <ConceptIcon icon={item.concept.icon} category={item.concept.category} size='sm' />
            )
        case 'action':
            return item.viewMode === 'grid' ? (
                <FaTh className='text-secondary h-4 w-4' />
            ) : (
                <FaList className='text-secondary h-4 w-4' />
            )
        case 'category':
            return <FaFilter className='text-secondary h-4 w-4' />
    }
}

interface CommandItemProps {
    item: PaletteItem
    itemIndex: number
    /** Number of items in the results: only the visible rows are in the DOM */
    setSize: number
    isSelected: boolean
    isExplored: boolean
    onPointerMove: (itemIndex: number, x: number, y: number) => void
    onActivate: (item: PaletteItem) => void
}

const CommandItem: React.FC<CommandItemProps> = memo(
    ({ item, itemIndex, setSize, isSelected, isExplored, onPointerMove, onActivate }) => {
        return (
            <div
                id={getOptionId(itemIndex)}
                aria-posinset={itemIndex + 1}
                aria-setsize={setSize}
                className={cn(
                    'group flex min-h-16 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition-colors',
                    isSelected ? 'bg-secondary/20' : 'hover:bg-primary/5',
                    isExplored && 'bg-success-subtle'
                )}
                onMouseMove={(e) => onPointerMove(itemIndex, e.clientX, e.clientY)}
                onClick={() => onActivate(item)}
                role='option'
                aria-selected={isSelected}
            >
                <div
                    className={cn(
                        'relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors',
                        isExplored
                            ? 'bg-success bg-success-hover'
                            : 'bg-primary/5 group-hover:bg-secondary/10'
                    )}
                >
                    <ItemIcon item={item} />
                    {isExplored && (
                        <FaCheckCircle className='text-success-muted absolute -right-1 -bottom-1 h-3.5 w-3.5' />
                    )}
                </div>
                <div className='min-w-0 flex-1'>
                    <div className='flex items-center gap-2'>
                        <span className='truncate font-medium'>{item.title}</span>
                        {isExplored && (
                            <span className='bg-success text-success shrink-0 rounded-full px-1.5 py-0.5 text-xs'>
                                Explored
                            </span>
                        )}
                    </div>
                    {item.subtitle && (
                        <div className='text-primary/50 truncate text-sm'>{item.subtitle}</div>
                    )}
                </div>
                {item.type === 'concept' && (
                    <div className='flex shrink-0 items-center gap-2'>
                        <FaInfoCircle className='text-primary/40 h-3 w-3' />
                    </div>
                )}
            </div>
        )
    }
)

CommandItem.displayName = 'CommandItem'

export default CommandPalette
