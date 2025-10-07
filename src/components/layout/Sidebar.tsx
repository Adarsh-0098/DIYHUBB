'use client'
import Link from 'next/link'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Home, Settings, Lightbulb, Users, Package, ShoppingBag, LogOut } from 'lucide-react'
import { Logo } from '@/lib/icons'
import { getAuth, signOut } from 'firebase/auth'
import { useRouter } from 'next/navigation'

export default function Sidebar() {
    const router = useRouter()
    const handleSignOut = async () => {
        const auth = getAuth();
        await signOut(auth);
        router.push('/');
    };

    return (
        <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
        <TooltipProvider>
        <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
            <Link
                href="#"
                className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
            >
                <Logo className="h-4 w-4 transition-all group-hover:scale-110" />
                <span className="sr-only">ReFurnishAI</span>
            </Link>
            <Tooltip>
                <TooltipTrigger asChild>
                <Link
                    href="/dashboard"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                >
                    <Home className="h-5 w-5" />
                    <span className="sr-only">Dashboard</span>
                </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Dashboard</TooltipContent>
            </Tooltip>
             <Tooltip>
                <TooltipTrigger asChild>
                <Link
                    href="/upload"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                >
                    <Lightbulb className="h-5 w-5" />
                    <span className="sr-only">AI Ideas</span>
                </Link>
                </TooltipTrigger>
                <TooltipContent side="right">AI Ideas</TooltipContent>
            </Tooltip>
            <Tooltip>
                <TooltipTrigger asChild>
                <Link
                    href="/gallery"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                >
                    <Users className="h-5 w-5" />
                    <span className="sr-only">Gallery</span>
                </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Gallery</TooltipContent>
            </Tooltip>
            <Tooltip>
                <TooltipTrigger asChild>
                <Link
                    href="/marketplace"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                >
                    <ShoppingBag className="h-5 w-5" />
                    <span className="sr-only">Marketplace</span>
                </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Marketplace</TooltipContent>
            </Tooltip>
            <Tooltip>
                <TooltipTrigger asChild>
                <Link
                    href="/forum"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                >
                    <Package className="h-5 w-5" />
                    <span className="sr-only">Forum</span>
                </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Forum</TooltipContent>
            </Tooltip>
        </nav>
        <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
            <Tooltip>
                <TooltipTrigger asChild>
                <button
                    onClick={handleSignOut}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                >
                    <LogOut className="h-5 w-5" />
                    <span className="sr-only">Logout</span>
                </button>
                </TooltipTrigger>
                <TooltipContent side="right">Logout</TooltipContent>
            </Tooltip>
        </nav>
        </TooltipProvider>
      </aside>
    )
}
