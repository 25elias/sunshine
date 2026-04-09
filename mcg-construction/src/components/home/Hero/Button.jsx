import Link from "next/link";

export const Button = () => {
    return (
        <div className="flex gap-12 mt-8 justify-center">
            <Link href="/" className="btn-cta_secondary">Know more</Link>
        </div>
    );
};


