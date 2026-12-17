import { useLayoutEffect, useRef } from 'react'
import { FaPlus, FaMinus, FaExpand, FaUndo } from 'react-icons/fa'
import type { GraphCanvasHandle } from './graph-canvas'

interface GraphZoomControlsProps {
    canvasRef: React.RefObject<GraphCanvasHandle | null>
    sidePanelOpen?: boolean
    /**
     * floating: on the graph, at the right (from 600px, left of the side panel when it is open).
     * above-sheet: given to the bottom sheet of small screens, which shows it just above itself.
     */
    placement?: 'floating' | 'above-sheet'
}

/** Marks the control in the top-right corner of the graph (the Global View icon, explore.tsx). */
const GRAPH_TOP_CONTROL_ATTRIBUTE = 'data-graph-top-control'

// Floating, under 600px: in the vertical middle, but never above the Global View icon
// (0.5rem + 2.5rem high + 0.5rem gap = 3.5rem). The column is 4 buttons of 2.5rem and 3 gaps
// of 0.375rem (11.125rem), so its top is 50% minus 5.5625rem.
// With the side panel open, from 600px: 1rem left of the panel (18rem, 20rem from 768px,
// 24rem from 1280px), so that the column stays between the panel and the controls panel.
// The width ranges do not overlap: an arbitrary min-[] rule comes after lg: in the CSS.
const floatingClasses = (sidePanelOpen: boolean) =>
    [
        'top-[max(3.5rem,calc(50%-5.5625rem))] sm:top-1/2 sm:-translate-y-1/2',
        sidePanelOpen
            ? 'max-sm:hidden sm:max-[48rem]:right-[19rem] min-[48rem]:max-lg:right-[21rem] lg:right-[25rem]'
            : ''
    ].join(' ')

const GraphZoomControls: React.FC<GraphZoomControlsProps> = ({
    canvasRef,
    sidePanelOpen = false,
    placement = 'floating'
}) => {
    const groupRef = useRef<HTMLDivElement>(null)

    // Above the sheet: a column when the height between the Global View icon and the sheet
    // allows it, else a row. Follows the real height of the sheet and of the page.
    useLayoutEffect(() => {
        const group = groupRef.current
        const sheet = group?.parentElement
        const page = sheet?.parentElement
        if (placement !== 'above-sheet' || !group || !sheet || !page) return

        const update = () => {
            const gap = parseFloat(getComputedStyle(group).marginBottom) || 0
            const topControl = page.querySelector<HTMLElement>(`[${GRAPH_TOP_CONTROL_ATTRIBUTE}]`)
            const reservedTop = topControl
                ? topControl.offsetTop + topControl.offsetHeight + gap
                : gap
            const room = sheet.offsetTop - gap - reservedTop
            const columnLength = Math.max(group.offsetWidth, group.offsetHeight)
            group.dataset['layout'] = room < columnLength ? 'row' : 'column'
        }
        update()
        const observer = new ResizeObserver(update)
        observer.observe(sheet)
        observer.observe(page)
        return () => observer.disconnect()
    }, [placement])

    const handleZoomIn = () => {
        canvasRef.current?.zoom(2, 300)
    }
    const handleZoomOut = () => {
        canvasRef.current?.zoom(0.5, 300)
    }
    const handleFit = () => {
        canvasRef.current?.zoomToFit(400, 40)
    }
    const handleReset = () => {
        canvasRef.current?.centerAt(0, 0, 400)
        setTimeout(() => canvasRef.current?.zoomToFit(400, 40), 100)
    }

    // 40px touch targets under 600px, 32px from 600px
    const btnClass =
        'flex h-10 w-10 sm:h-8 sm:w-8 cursor-pointer items-center justify-center rounded-lg bg-surface/90 backdrop-blur-sm border border-primary/10 text-primary/70 hover:text-primary hover:bg-surface transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary'

    return (
        <div
            ref={groupRef}
            className={`absolute right-2 z-30 flex gap-1.5 ${
                placement === 'above-sheet'
                    ? 'bottom-full mb-2 flex-col data-[layout=row]:flex-row'
                    : `flex-col transition-[right] duration-300 ${floatingClasses(sidePanelOpen)}`
            }`}
        >
            <button
                onClick={handleZoomIn}
                className={btnClass}
                title='Zoom in'
                aria-label='Zoom in'
            >
                <FaPlus className='h-3.5 w-3.5' />
            </button>
            <button
                onClick={handleZoomOut}
                className={btnClass}
                title='Zoom out'
                aria-label='Zoom out'
            >
                <FaMinus className='h-3.5 w-3.5' />
            </button>
            <button
                onClick={handleFit}
                className={btnClass}
                title='Fit to screen'
                aria-label='Fit to screen'
            >
                <FaExpand className='h-3.5 w-3.5' />
            </button>
            <button
                onClick={handleReset}
                className={btnClass}
                title='Reset view'
                aria-label='Reset view'
            >
                <FaUndo className='h-3.5 w-3.5' />
            </button>
        </div>
    )
}

export default GraphZoomControls
