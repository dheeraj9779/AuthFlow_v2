"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupText,
    InputGroupTextarea,
} from "@/components/ui/input-group"
import { Separator } from "@/components/ui/separator"
import { ArrowUpNarrowWide } from "lucide-react"
import { authClient } from "@/lib/auth-client"
import { useRouter } from 'next/navigation';


const formSchema = z.object({
    email: z
        .email("Enter a valid email address."),
    password: z
        .string()
        .min(8, "Description must be at least 8 characters.")
        .max(20, "Description must be at most 20 characters."),
})

export default function Login() {
    const { data: session } = authClient.useSession();
    const router = useRouter();
    console.log("Current session:", session);
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    async function socialLogin(provider: string) {
        await authClient.signIn.social({provider: provider})
    }

    async function logout(){
        await authClient.signOut();
        router.push('/');
        
    }

    function onSubmit(data: z.infer<typeof formSchema>) {
        console.log("Form submitted:", data)
        toast.success("Form submitted successfully", {
            position: "top-right",
            classNames: {
                content: "flex flex-col gap-2",
            },
            style: {
                "--border-radius": "calc(var(--radius)  + 4px)",
            } as React.CSSProperties,
        })
    }

    return (
        <Card className="w-full sm:max-w-md">
            <CardHeader>
                <CardTitle>{session ? `Logged in as ${session?.user.name}` : 'Login'}</CardTitle>
                <CardDescription>
                    Fill in the form to login to your account.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="form-rhf-demo-title">
                                        Email
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="form-rhf-demo-title"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Enter your email"

                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="password"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="form-rhf-demo-description">
                                        Password
                                    </FieldLabel>

                                    <Input
                                        {...field}
                                        id="form-rhf-demo-title"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Enter your password here"
                                        autoComplete="off"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                </form>
            </CardContent>
            <CardFooter>
                {session === null && <Field orientation="horizontal">
                    <Button type="submit" form="form-rhf-demo">
                        Login
                    </Button>
                </Field>}
                {session && <Field orientation="horizontal">
                    <Button type="button" variant="destructive" form="form-rhf-demo" onClick={logout}>
                        Logout
                    </Button>
                </Field>}
                
            </CardFooter>
            <Separator/>
            <div className="flex flex-col justify-around gap-8 sm:flex-row">
                <Button variant="outline" onClick={() => socialLogin("google")} className="bg-blue-400">Google</Button>
                <Button variant="outline" onClick={() => socialLogin("github")} className="bg-green-400">Github</Button>
                <Button variant="outline">Facebook</Button>
            </div>
        </Card>
    )
}
