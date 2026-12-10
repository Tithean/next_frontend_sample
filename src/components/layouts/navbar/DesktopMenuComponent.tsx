import {
  NavigationMenu,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Book, Sunset, Trees, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { renderMenuItem } from "./co_menu_fn";


export default function DesktopMenu(
    {
  logo = {
    url: "https://www.shadcnblocks.com",
    src: "https://cdn.shadcnblocks.com/shadcnblocks/block/logos/shadcnblockscom-icon.svg",
    alt: "logo",
    title: "Shadcnblocks.com",
  },
  menu = [
    { title: "Home", url: "#" },
    {
      title: "Products",
      url: "#",
      items: [
        {
          title: "Blog",
          description: "The latest industry news, updates, and info",
          icon: <Book className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Company",
          description: "Our mission is to innovate and empower the world",
          icon: <Trees className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Careers",
          description: "Browse job listing and discover our workspace",
          icon: <Sunset className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Support",
          description:
            "Get in touch with our support team or visit our community forums",
          icon: <Zap className="size-5 shrink-0" />,
          url: "#",
        },
      ],
    },
    {
      title: "Resources",
      url: "#",
      items: [
        {
          title: "Help Center",
          description: "Get all the answers you need right here",
          icon: <Zap className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Contact Us",
          description: "We are here to help you with any questions you have",
          icon: <Sunset className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Status",
          description: "Check the current status of our services and APIs",
          icon: <Trees className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Terms of Service",
          description: "Our terms and conditions for using our services",
          icon: <Book className="size-5 shrink-0" />,
          url: "#",
        },
      ],
    },
    {
      title: "Pricing",
      url: "#",
    },
    {
      title: "Blog",
      url: "#",
    },
  ],
  auth = {
    login: { title: "Login", url: "#" },
    signup: { title: "Sign up", url: "#" },
  },
}
) {
  return (
    <nav className="hidden px-24 items-center justify-between lg:flex">
      <div className="flex items-center gap-6">
        {/* Logo */}
        <a href={logo.url} className="flex items-center gap-2">
          <img src={logo.src} className="max-h-8 dark:invert" alt={logo.alt} />
          <span className="text-lg font-semibold tracking-tighter">
            {logo.title}
          </span>
        </a>
      </div>
      <div className="flex items-center justify-center">
        <NavigationMenu>
          <NavigationMenuList>
            {menu.map((item) => renderMenuItem(item))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          render={<a href={auth.login.url} />}
          nativeButton={false}
        >
          {auth.login.title}
        </Button>
        <Button
          size="sm"
          render={<a href={auth.signup.url} />}
          nativeButton={false}
        >
          {auth.signup.title}
        </Button>
      </div>
    </nav>
  );
}
