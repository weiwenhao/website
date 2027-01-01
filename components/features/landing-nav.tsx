"use client"

import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

export function LandingNav() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <Link href="/docs/get-started" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Install
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Documents</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[540px]">
              <ListItem title="Get Started" href="/docs/get-started">
                Installation and quickstart guide
              </ListItem>

              <ListItem title="X Syntax" href="/docs/x-syntax">
                X Mode Syntax
              </ListItem>

              <ListItem title="N Syntax" href="/docs/syntax">
                N Mode Syntax
              </ListItem>

              <ListItem
                title="Std Library"
                href="/stds"
              >
                Standard Library Documentation
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/docs/contribute" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Contribute
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/news" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              News
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/blog" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Blog
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Projects</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              <ListItem
                title="Nacoo"
                href="https://github.com/weiwenhao/nacoo"
                target="_blank"
                rel="noopener noreferrer"
              >
                Native macOS launcher built on CPUI-X, 3.7 MB binary
              </ListItem>
              <ListItem
                title="CPUI-X"
                href="https://github.com/weiwenhao/cpui-x"
                target="_blank"
                rel="noopener noreferrer"
              >
                Cross-platform native desktop UI library rendered on CPU, 20,200 FPS average
              </ListItem>
              <ListItem
                title="NaxUI"
                href="https://github.com/wzzc-dev/naxui"
                target="_blank"
                rel="noopener noreferrer"
              >
                Native GPU-rendered declarative UI framework for desktop and Web
              </ListItem>
              <ListItem
                title="Dbdriver"
                href="https://github.com/weiwenhao/dbdriver"
                target="_blank"
                rel="noopener noreferrer"
              >
                MySQL, PostgreSQL, and Redis database driver
              </ListItem>
              <ListItem
                title="API Framework"
                href="https://github.com/weiwenhao/emoji-api"
                target="_blank"
                rel="noopener noreferrer"
              >
                RESTful API example, also usable as an API framework
              </ListItem>
              <ListItem
                title="Llama.n"
                href="https://github.com/weiwenhao/llama.n"
                target="_blank"
                rel="noopener noreferrer"
              >
                Llama 2 model inference implementation
              </ListItem>
              <ListItem
                title="Tetris Game"
                href="https://github.com/weiwenhao/tetris"
                target="_blank"
                rel="noopener noreferrer"
              >
                Tetris game, macOS only
              </ListItem>
              <ListItem
                title="Playground Server"
                href="https://github.com/weiwenhao/playground"
                target="_blank"
                rel="noopener noreferrer"
              >
                Playground server API implementation
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/playground" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Playground
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, href, ...props }, ref) => {
  const linkClassName = cn(
    "block select-none space-y-1 rounded-none p-3 leading-none no-underline outline-none transition-colors hover:bg-[#F0F0EE] hover:text-[#0E0E10] focus:bg-[#F0F0EE] focus:text-[#0E0E10]",
    className
  )
  const content = (
    <>
      <div className="text-sm font-medium leading-none">{title}</div>
      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
        {children}
      </p>
    </>
  )
  return (
    <li>
      <NavigationMenuLink asChild>
        {href && href.startsWith("/") ? (
          <Link ref={ref} href={href} className={linkClassName} {...props}>
            {content}
          </Link>
        ) : (
          <a ref={ref} href={href} className={linkClassName} {...props}>
            {content}
          </a>
        )}
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
