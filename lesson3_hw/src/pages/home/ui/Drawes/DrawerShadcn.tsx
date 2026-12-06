import { Button } from "@/shared/ui/button"
import { Card, CardContent } from "@/shared/ui/card"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/shared/ui/drawer"
import { useFormStore } from "../../store/useFormStore"

export const DrawerShadcn = () => {

    const userDataShadcn = useFormStore((state) => state.userDataShadcn)

    return (
        <Drawer swipeDirection="left">
            <DrawerTrigger render={<Button type="button" variant="outline" size="lg" className="w-full" />}>
                View user details
            </DrawerTrigger>
            <DrawerContent>
                <DrawerHeader className="px-5 pt-6">
                    <DrawerTitle className="text-xl font-semibold">User details</DrawerTitle>
                    <DrawerDescription>Details from the registration form.</DrawerDescription>
                </DrawerHeader>
                <div className="min-h-0 overflow-y-auto px-5 py-5">
                    {userDataShadcn ? (
                        <Card>
                            <CardContent>
                                <div className="flex items-center gap-3 border-b border-border pb-4">
                                    <div aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 font-semibold text-primary uppercase">
                                        {userDataShadcn.name.charAt(0)}{userDataShadcn.surname.charAt(0)}
                                    </div>
                                    <p className="min-w-0 text-base font-semibold wrap-anywhere">
                                        {userDataShadcn.name} {userDataShadcn.surname}
                                    </p>
                                </div>
                                <dl className="grid gap-3 pt-4">
                                    <div className="grid gap-1">
                                        <dt className="text-xs font-medium text-muted-foreground">Email</dt>
                                        <dd className="wrap-anywhere">{userDataShadcn.email}</dd>
                                    </div>
                                    <div className="grid gap-1">
                                        <dt className="text-xs font-medium text-muted-foreground">Gender</dt>
                                        <dd>{userDataShadcn.sex}</dd>
                                    </div>
                                </dl>
                            </CardContent>
                        </Card>
                    ) : (
                        <p className="rounded-xl border border-dashed border-border bg-muted/40 p-4 text-sm text-muted-foreground">
                            Submit the registration form to see the user details here.
                        </p>
                    )}
                </div>
                <DrawerFooter className="px-5 pb-5">
                    <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    )
}
