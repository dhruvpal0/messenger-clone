'use client';

import { useState,useCallback } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";

type Variant = "LOGIN" | "REGISTER";


const AuthForm = () => {

    const [variant, setVariant] = useState<Variant>("LOGIN");
    const [isLoading, setIsLoading] = useState(false);
    
    const toggleVariant = useCallback(() => {
    //     setVariant((variant) => variant === "LOGIN" ? "REGISTER" : "LOGIN");
    // }, [variant]);
    if (variant === "LOGIN"){
        setVariant("REGISTER");
    } else {
        setVariant("LOGIN");
    }
    },[variant]);

    const {
        register,
        handleSubmit,
        formState: {
            errors
        } 
    } = useForm<FieldValues>({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
        }
    });
    const onSubmit: SubmitHandler<FieldValues> = (data) => {
        setIsLoading(true);
    }
 
    return (
        <div>
        Auth Form2!
        </div>
    );
}   
export default AuthForm;
