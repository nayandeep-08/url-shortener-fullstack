const TextField = ({
label,
id,
type,
errors,
register,
required,
message,
className,
min,
placeholder,
}) => {
return ( <div className="flex flex-col gap-2">


  <label
    htmlFor={id}
    className={`${
      className || ""
    } text-slate-300 font-medium`}
  >
    {label}
  </label>

  <input
    type={type}
    id={id}
    placeholder={placeholder}
    className={`
      ${className || ""}
      px-4 py-3
      bg-white/5
      border
      rounded-xl
      outline-none
      text-white
      placeholder:text-slate-500
      backdrop-blur-xl
      transition-all
      duration-300
      focus:border-blue-500
      focus:ring-2
      focus:ring-blue-500/20
      ${
        errors[id]?.message
          ? "border-red-500"
          : "border-white/10"
      }
    `}
    {...register(id, {
      required: { value: required, message },

      minLength: min
        ? {
            value: min,
            message: "Minimum 6 characters required",
          }
        : undefined,

      pattern:
        type === "email"
          ? {
              value:
                /^[a-zA-Z0-9]+@(?:[a-zA-Z0-9]+\.)+com+$/,
              message: "Invalid email",
            }
          : type === "url"
          ? {
              value:
                /^(https?:\/\/)?(([a-zA-Z0-9\u00a1-\uffff-]+\.)+[a-zA-Z\u00a1-\uffff]{2,})(:\d{2,5})?(\/[^\s]*)?$/,
              message: "Please enter a valid URL",
            }
          : undefined,
    })}
  />

  {errors[id]?.message && (
    <p className="text-sm text-red-400 font-medium">
      {errors[id]?.message}
    </p>
  )}

</div>


);
};

export default TextField;
