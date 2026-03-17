import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import RegisterSchema from "./RegisterSchema";

const RegisterForm = () => {
    const {register, handleSubmit, formState: {errors}, } = useForm({
        resolver: zodResolver(RegisterSchema)
    });
    const onRegister = (data) => {
        console.log(data)
    }
    return(
        <form onSubmit={handleSubmit(onRegister)}>
            <div>
                <input placeholder="name" type="text" {...register("name")}/>
                {errors.name && (
                    <p>{errors.password.message}</p>
                )}
            </div>

            <div>
                <input placeholder="email" type="email" {...register("email")} />
                {errors.email && (
                    <p>{errors.email.message}</p>
                )}
            </div>

            <div>
                <input placeholder="password" type="password" {...register("password")} />
                {errors.password && (
                    <p>{errors.password.message}</p>
                )}
            </div>

            <button type="submit">Submit</button>
        </form>
    )
}

export default RegisterForm;