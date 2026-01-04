import Sidebar from "@/components/layout/Sidebar";

export default function WorkerLayout({ children }: { children: React.ReactNode }) {
    return <>
        <Sidebar  role="worker" />
        {children}
    </>;
}
