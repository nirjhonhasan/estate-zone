"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import IconInput from "./IconInput";

// Password box with a show / hide eye button
export default function PasswordInput(props) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <IconInput icon={Lock} type={show ? "text" : "password"} className="pr-11" {...props} />
      <button
        type="button"
        onClick={() => setShow(!show)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute top-1/2 right-3.5 -translate-y-1/2 text-white/40 hover:text-white"
      >
        {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}
