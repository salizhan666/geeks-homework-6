import { FormAntd } from "./ui/Forms/FormAntd"
import { FormShadcn } from "./ui/Forms/FormShadcn"
import { RequestsAntd, RequestsShadcn } from "./ui/RequestLists"

export const Home = () => {
    return (
        <main className="mx-auto grid max-w-4xl gap-6 p-4 sm:grid-cols-2 sm:p-6">
            <section aria-labelledby="shadcn-heading" className="grid min-w-0 content-start justify-items-center gap-4">
                <h2 id="shadcn-heading" className="w-full max-w-sm text-lg font-semibold">shadcn/ui</h2>
                <FormShadcn />
                <RequestsShadcn />
            </section>
            <section aria-labelledby="antd-heading" className="grid min-w-0 content-start justify-items-center gap-4">
                <h2 id="antd-heading" className="w-full max-w-sm text-lg font-semibold">Ant Design</h2>
                <FormAntd />
                <RequestsAntd />
            </section>
        </main>
    )
}
