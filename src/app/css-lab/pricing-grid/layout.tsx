import type { JSX, ReactNode } from "react";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], axes: ["opsz"] });

export default function PricingGridLayout({ children }: { children: ReactNode }): JSX.Element {
	return <div className={inter.className}>{children}</div>;
}
