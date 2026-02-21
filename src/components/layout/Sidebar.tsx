import AdSlot from '../ui/AdSlot';

export default function Sidebar() {
    return (
        <aside className="hidden lg:block w-[300px] flex-shrink-0">
            <div className="sticky top-24">
                <AdSlot variant="sidebar" />
            </div>
        </aside>
    );
}
