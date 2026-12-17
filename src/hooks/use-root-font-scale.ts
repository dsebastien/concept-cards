import { useEffect, useState } from 'react'

/** Root font size of the browser default, the base of the rem-based sizes */
const BASE_ROOT_FONT_SIZE = 16

/** Root font size divided by 16: 1 with the default browser setting */
export const readRootFontScale = (): number => {
    if (typeof document === 'undefined') return 1
    const size = parseFloat(getComputedStyle(document.documentElement).fontSize)
    return Number.isFinite(size) && size > 0 ? size / BASE_ROOT_FONT_SIZE : 1
}

/**
 * Returns the root font scale (root font size / 16) and follows its changes while the page
 * is open. Components that estimate the height of rem-based rows in px multiply by it.
 *
 * A hidden probe of 1rem width is observed: its width changes with the root font size.
 */
export const useRootFontScale = (): number => {
    const [scale, setScale] = useState(readRootFontScale)

    useEffect(() => {
        if (typeof document === 'undefined' || typeof ResizeObserver === 'undefined') {
            return undefined
        }
        const probe = document.createElement('div')
        probe.setAttribute('aria-hidden', 'true')
        probe.style.cssText =
            'position:absolute;top:0;left:0;width:1rem;height:0;overflow:hidden;visibility:hidden;pointer-events:none'
        document.body.appendChild(probe)
        const observer = new ResizeObserver(() => setScale(readRootFontScale()))
        observer.observe(probe)
        return () => {
            observer.disconnect()
            probe.remove()
        }
    }, [])

    return scale
}
