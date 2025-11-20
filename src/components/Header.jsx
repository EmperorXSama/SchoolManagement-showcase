'use client'

import { Fragment } from 'react'
import Link from 'next/link'
import { Popover, Transition } from '@headlessui/react'
import clsx from 'clsx'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Logo } from '@/components/Logo'
import { NavLink } from '@/components/NavLink'

function MobileNavLink({ href, children }) {
  return (
    <Popover.Button as={Link} href={href} className="block w-full p-2">
      {children}
    </Popover.Button>
  )
}

function MobileNavIcon({ open }) {
  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-3.5 overflow-visible stroke-slate-700"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path
        d="M0 1H14M0 7H14M0 13H14"
        className={clsx(
          'origin-center transition',
          open && 'scale-90 opacity-0',
        )}
      />
      <path
        d="M2 2L12 12M12 2L2 12"
        className={clsx(
          'origin-center transition',
          !open && 'scale-90 opacity-0',
        )}
      />
    </svg>
  )
}

function MobileNavigation() {
  return (
    <Popover>
      <Popover.Button
        className="relative z-10 flex h-8 w-8 items-center justify-center ui-not-focus-visible:outline-none"
        aria-label="Toggle Navigation"
      >
        {({ open }) => <MobileNavIcon open={open} />}
      </Popover.Button>
      <Transition.Root>
        <Transition.Child
          as={Fragment}
          enter="duration-150 ease-out"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="duration-150 ease-in"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Popover.Overlay className="fixed inset-0 bg-slate-300/50" />
        </Transition.Child>
        <Transition.Child
          as={Fragment}
          enter="duration-150 ease-out"
          enterFrom="opacity-0 scale-95"
          enterTo="opacity-100 scale-100"
          leave="duration-100 ease-in"
          leaveFrom="opacity-100 scale-100"
          leaveTo="opacity-0 scale-95"
        >
          <Popover.Panel
              as="div"
              // General Popover Styling: Consistent shadow, subtle rounded corners, and padding
              className="absolute inset-x-0 top-full mt-4 flex origin-top flex-col gap-y-2 rounded-2xl bg-white p-5 text-base tracking-tight text-slate-900 shadow-2xl ring-1 ring-slate-900/5"
          >
            {/* Navigation Links */}
           {/* <MobileNavLink href="#features">Features</MobileNavLink>
            <MobileNavLink href="#testimonials">Testimonials</MobileNavLink>*/}

            {/* Separator Line: Thicker and clearly defined */}
            <hr className="my-3 border-t-2 border-slate-200/60" />

            {/* Contact Section: Using a Grouped Layout */}
            <div className="flex flex-col gap-y-2 pt-1">
              <h4 className="flex items-center text-sm font-semibold text-slate-600">
                {/* Icon Placeholder for Email */}
                <svg className="w-5 h-5 mr-3 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                dynamic-branch@protonmail.com
              </h4>
              <h4 className="flex items-center text-sm font-semibold text-slate-600">
                {/* Icon Placeholder for Phone */}
                <svg className="w-5 h-5 mr-3 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                +212-677446843
              </h4>
            </div>
          </Popover.Panel>
        </Transition.Child>
      </Transition.Root>
    </Popover>
  )
}

export function Header() {
  return (
    <header className="py-10">
      <Container>
        <nav className="relative z-50 flex justify-between">
          <div className="flex items-center md:gap-x-12">
            <Link href="#" aria-label="Home">
              <Logo className="h-10 w-auto" />
            </Link>
            <div className="hidden md:flex md:gap-x-6">
              {/* Arabic Navigation Links */}
             {/* <NavLink href="#features">الميزات</NavLink>
              <NavLink href="#testimonials">آراء</NavLink>*/}
            </div>
          </div>

          {/* --- CONTACT INFO SECTION (REPLACED AUTH) --- */}
          <div className="flex items-center gap-x-5 md:gap-x-8">

            {/* 1. Desktop Email Link (Replaces 'Sign In') */}
            <div className="hidden md:block">
              <a
                  href="mailto:dynamic-branch@protonmail.com"
                  className="text-sm font-semibold leading-6 text-slate-700 hover:text-cyan-600 transition"
              >
                dynamic-branch@protonmail.com
              </a>
            </div>

            {/* 2. Desktop Phone Button (Replaces 'Get started') */}
            <Button href="tel:+212677446843"  className="group bg-[#1683ab]">
              {/* We use the 'tel:' protocol to make it clickable on mobile */}
              <span>
          Call Us <span className="hidden lg:inline">+212-677446843</span>
        </span>
            </Button>

            {/* 3. Mobile Navigation (Kept as is) */}
            <div className="-mr-1 md:hidden">
              <MobileNavigation />
            </div>
          </div>
        </nav>
      </Container>
    </header>
  )
}
