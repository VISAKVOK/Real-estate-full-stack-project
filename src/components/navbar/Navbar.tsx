
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";


type Navigationmenu = {
    path: string;
    name: string;
}

const menuobject: Navigationmenu[] = [
    {
        path: "/",
        name: "Home"
    },
]


export default function Navigationemnu() {
    const pathName = usePathname();

    return (
        <nav className="flex items-center gap-8 px-10 py-5 bg-gray-100">
            {menuobject.map((menu) => {
                const isActive = pathName === menu.path;

                return (
                    <Link
                        key={menu.path}
                        href={menu.path}
                        className={`
                            transition-colors duration-200
                            ${isActive
                                ? "text-blue-500 font-bold border-b-2 border-blue-400 pb-1"
                                : "text-gray-300 hover:text-blue-400"
                            }
                        `}
                    >
                        {menu.name}
                    </Link>
                );
            })}
        </nav>
    );
}
