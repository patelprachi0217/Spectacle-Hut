export interface NavItem {
    label: string
    href: string
}

export const NAV: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Categories", href: "/categories" },
    { label: "Brands", href: "/brands" },
    { label: "Contact", href: "/contact" }
]