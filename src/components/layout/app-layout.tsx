import { Outlet, useLocation } from 'react-router'
import Header from './header'
import Footer from './footer'
import ScrollToTop from '@/components/ui/scroll-to-top'
import ScrollToTopButton from '@/components/ui/scroll-to-top-button'

const AppLayout: React.FC = () => {
    // The graph page fills the screen under the header and does not scroll: no footer below it
    const { pathname } = useLocation()
    const isGraphPage = pathname === '/explore' || pathname.startsWith('/explore/')

    return (
        <>
            <ScrollToTop />
            <Header />
            <main className='flex w-full flex-1 flex-col items-center'>
                <Outlet />
            </main>
            {!isGraphPage && <Footer />}
            <ScrollToTopButton />
        </>
    )
}

export default AppLayout
