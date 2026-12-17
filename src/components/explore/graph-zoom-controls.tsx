import { FaPlus, FaMinus, FaExpand, FaUndo } from 'react-icons/fa'
import type { GraphCanvasHandle } from './graph-canvas'

interface GraphZoomControlsProps {
    canvasRef: React.RefObject<GraphCanvasHandle | null>
    sidePanelOpen?: boolean
}

const GraphZoomControls: React.FC<GraphZoomControlsProps> = ({
    canvasRef,
    sidePanelOpen = false
}) => {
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

    const btnClass =
        'flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-surface/90 backdrop-blur-sm border border-primary/10 text-primary/70 hover:text-primary hover:bg-surface transition-colors shadow-sm'

    return (
        // Small screens: when the bottom sheet (at most 45vh high) is open, the controls
        // sit 0.5rem above it instead of in the vertical middle, where the sheet covers them.
        <div
            className={`absolute top-1/2 right-2 z-30 flex -translate-y-1/2 flex-col gap-1.5 transition-all duration-300 ${sidePanelOpen ? 'max-sm:top-auto max-sm:bottom-[calc(45vh+0.5rem)] max-sm:translate-y-0 sm:right-[21rem] lg:right-[25rem]' : ''}`}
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
