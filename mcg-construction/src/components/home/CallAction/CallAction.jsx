import { Button } from "./Button"

export const CalltoAction = () => {
    return (
        <section className="w-full bg-amber-400 text-white py-12">
            <div className="wrapper flex flex-col xs:flex-row sm:gap-4 justify-between xs:items-center ">
                <div>
                    <span className="text-md capitalize mb-2">Have any ideas in your mind?</span>
                    <h2>Create your next project with us</h2>
                </div>
                <Button />
            </div>
        </section>
    );
};