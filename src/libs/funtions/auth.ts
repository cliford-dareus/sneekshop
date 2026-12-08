import { InputProps } from "@/components/forms/signupForm";
import axios from "axios";

export const signup = async (formdata: InputProps) => {
    return await axios.post("/api/register", formdata);
};
